#!/usr/bin/env bash
# Bootstraps the repository's pinned toolchain, Node dependencies, and git
# hooks for cloud environments. Reads CI tool pins from
# .github/actions/setup-tools/action.yml and package.json.
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd -- "$SCRIPT_DIR/.." && pwd)"
ACTION_YML="$REPO_ROOT/.github/actions/setup-tools/action.yml"
PACKAGE_JSON="$REPO_ROOT/package.json"

SEMVER_RE='^[0-9]+\.[0-9]+\.[0-9]+([.-][0-9A-Za-z.-]+)?$'
INT_RE='^[0-9]+$'
SHA256_RE='^[0-9a-fA-F]{64}$'

require_match() {
  local name="$1"
  local value="$2"
  local pattern="$3"
  local source_file="$4"
  if [[ ! "$value" =~ $pattern ]]; then
    printf 'Failed to parse %s from %s (got: %s)\n' "$name" "$source_file" "$value" >&2
    return 1
  fi
}

read_pnpm_version() {
  awk '
    /"packageManager"[[:space:]]*:[[:space:]]*"pnpm@/ {
      line = $0
      sub(/^.*"packageManager"[[:space:]]*:[[:space:]]*"pnpm@/, "", line)
      sub(/[+"].*$/, "", line)
      print line
      exit
    }
  ' "$PACKAGE_JSON"
}

read_node_major() {
  awk '
    /^[[:space:]]*#/ { next }
    /^[[:space:]]*node-version:[[:space:]]*/ {
      line = $0
      sub(/^[[:space:]]*node-version:[[:space:]]*/, "", line)
      sub(/[[:space:]]*(#.*)?$/, "", line)
      gsub(/^["'\'']|["'\'']$/, "", line)
      print line
      exit
    }
  ' "$ACTION_YML"
}

read_action_pin() {
  local prefix="$1"
  awk -v prefix="$prefix" '
    /^[[:space:]]*#/ { next }
    {
      idx = index($0, prefix)
      if (idx > 0) {
        val = substr($0, idx + length(prefix))
        sub(/[^0-9A-Za-z._-].*$/, "", val)
        print val
        exit
      }
    }
  ' "$ACTION_YML"
}

read_betterleaks_env() {
  local key="$1"
  awk -v key="$key" '
    /^[[:space:]]*-[[:space:]]*name:[[:space:]]*Install betterleaks([[:space:]]*(#.*)?)?$/ {
      in_step = 1
      next
    }
    in_step && /^[[:space:]]*-[[:space:]]*(name|uses):/ {
      in_step = 0
    }
    !in_step || /^[[:space:]]*#/ { next }
    $0 ~ ("^[[:space:]]*" key ":[[:space:]]*") {
      line = $0
      sub("^[[:space:]]*" key ":[[:space:]]*", "", line)
      sub(/[[:space:]]*(#.*)?$/, "", line)
      gsub(/^["'\'']|["'\'']$/, "", line)
      print line
      exit
    }
  ' "$ACTION_YML"
}

ensure_bashrc_path() {
  touch "$HOME/.bashrc"
  if [ "$(head -n 1 "$HOME/.bashrc")" != "$PATH_LINE" ]; then
    (
      tmp_rc="$(mktemp "$HOME/.bashrc.XXXXXX")"
      trap 'rm -f "$tmp_rc"' EXIT
      chmod --reference="$HOME/.bashrc" "$tmp_rc"
      {
        printf '%s\n' "$PATH_LINE"
        grep -vxF -- "$PATH_LINE" "$HOME/.bashrc" || [ "$?" -eq 1 ]
      } > "$tmp_rc"
      mv "$tmp_rc" "$HOME/.bashrc"
    )
  fi
}

node_major_of() {
  local node_bin="$1"
  if [ ! -x "$node_bin" ]; then
    printf '0\n'
    return 0
  fi
  "$node_bin" -p 'process.versions.node.split(".")[0]' 2>/dev/null || printf '0\n'
}

ensure_node() {
  if [ "$(node_major_of "$NODE_LINK/bin/node")" = "$NODE_MAJOR" ]; then
    return 0
  fi
  if [ -d "$NODE_LINK" ] && [ ! -L "$NODE_LINK" ]; then
    printf 'Expected %s to be a symlink, found a directory\n' "$NODE_LINK" >&2
    return 1
  fi

  local nvm_dir="${NVM_DIR:-/opt/nvm}"
  local node_bin=""
  if [ -s "$nvm_dir/nvm.sh" ]; then
    node_bin="$(
      set +u
      export NVM_DIR="$nvm_dir"
      export NVM_SYMLINK_CURRENT=false
      . "$NVM_DIR/nvm.sh" --no-use >&2
      resolved="$(nvm which "$NODE_MAJOR" 2>/dev/null || true)"
      if [ -z "$resolved" ] || [ ! -x "$resolved" ]; then
        nvm install --no-progress "$NODE_MAJOR" >&2
        resolved="$(nvm which "$NODE_MAJOR")"
      fi
      printf '%s\n' "$resolved"
    )"
  else
    if [ -L "$NODE_LINK" ]; then
      rm -f "$NODE_LINK"
      hash -r
    fi
    local active_node
    active_node="$(command -v node 2>/dev/null || true)"
    if [ "$(node_major_of "$active_node")" = "$NODE_MAJOR" ]; then
      node_bin="$(readlink -f "$active_node")"
    else
      printf 'Node %s is not on PATH and %s/nvm.sh was not found\n' "$NODE_MAJOR" "$nvm_dir" >&2
      return 1
    fi
  fi

  if [ "$(node_major_of "$node_bin")" != "$NODE_MAJOR" ]; then
    printf 'Resolved Node binary (%s) is not major %s\n' "$node_bin" "$NODE_MAJOR" >&2
    return 1
  fi

  local node_prefix
  node_prefix="$(dirname "$(dirname "$node_bin")")"
  case "$node_prefix" in
    /|/usr|/usr/local)
      # System Node is already on PATH; symlinking system prefixes ahead of
      # $HOME/.local/bin would let system tools shadow pinned binaries.
      return 0
      ;;
  esac

  ln -sfn "$node_prefix" "$NODE_LINK"
  hash -r
}

ensure_pnpm() {
  if [ "$(pnpm_config_manage_package_manager_versions=false pnpm -v 2>/dev/null || true)" != "$PNPM_VERSION" ]; then
    npm install --global --no-fund --no-audit "pnpm@${PNPM_VERSION}"
    hash -r
  fi
}

ensure_openspec() {
  if [ "$(openspec --version 2>/dev/null || true)" != "$OPENSPEC_VERSION" ]; then
    npm install --global --no-fund --no-audit "@fission-ai/openspec@${OPENSPEC_VERSION}"
    hash -r
  fi
}

ensure_uv_tools() {
  if [ "$(just --version 2>/dev/null || true)" != "just ${JUST_VERSION}" ]; then
    uv tool install --force "rust-just==${JUST_VERSION}"
    hash -r
  fi
  if [ "$(pre-commit --version 2>/dev/null || true)" != "pre-commit ${PRE_COMMIT_VERSION}" ]; then
    uv tool install --force "pre-commit==${PRE_COMMIT_VERSION}"
    hash -r
  fi
}

ensure_betterleaks() {
  if command -v betterleaks >/dev/null 2>&1; then
    return 0
  fi
  if [ "$(uname -s)-$(uname -m)" != "Linux-x86_64" ]; then
    printf 'Unsupported platform for betterleaks install: %s-%s\n' "$(uname -s)" "$(uname -m)" >&2
    return 1
  fi
  (
    tmp="$(mktemp -d)"
    trap 'rm -rf "$tmp"' EXIT
    curl -sSfL \
      "https://github.com/betterleaks/betterleaks/releases/download/v${BETTERLEAKS_VERSION}/betterleaks_${BETTERLEAKS_VERSION}_linux_x64.tar.gz" \
      -o "$tmp/betterleaks.tar.gz"
    printf '%s  %s\n' "$BETTERLEAKS_SHA256" "$tmp/betterleaks.tar.gz" | sha256sum -c -
    tar -xzf "$tmp/betterleaks.tar.gz" -C "$tmp" betterleaks
    install -m 0755 "$tmp/betterleaks" "$HOME/.local/bin/betterleaks"
  )
  hash -r
}

main() {
  [ -f "$ACTION_YML" ] || { printf 'Missing %s\n' "$ACTION_YML" >&2; return 1; }
  [ -f "$PACKAGE_JSON" ] || { printf 'Missing %s\n' "$PACKAGE_JSON" >&2; return 1; }

  PNPM_VERSION="$(read_pnpm_version)"
  require_match "pnpm version" "$PNPM_VERSION" "$SEMVER_RE" "$PACKAGE_JSON"

  NODE_MAJOR="$(read_node_major)"
  require_match "node-version" "$NODE_MAJOR" "$INT_RE" "$ACTION_YML"

  JUST_VERSION="$(read_action_pin "rust-just==")"
  require_match "rust-just version" "$JUST_VERSION" "$SEMVER_RE" "$ACTION_YML"

  PRE_COMMIT_VERSION="$(read_action_pin "pre-commit==")"
  require_match "pre-commit version" "$PRE_COMMIT_VERSION" "$SEMVER_RE" "$ACTION_YML"

  OPENSPEC_VERSION="$(read_action_pin "@fission-ai/openspec@")"
  require_match "@fission-ai/openspec version" "$OPENSPEC_VERSION" "$SEMVER_RE" "$ACTION_YML"

  BETTERLEAKS_VERSION="$(read_betterleaks_env "VERSION")"
  require_match "betterleaks VERSION" "$BETTERLEAKS_VERSION" "$SEMVER_RE" "$ACTION_YML"

  BETTERLEAKS_SHA256="$(read_betterleaks_env "SHA256")"
  require_match "betterleaks SHA256" "$BETTERLEAKS_SHA256" "$SHA256_RE" "$ACTION_YML"

  NODE_LINK="$HOME/.local/node${NODE_MAJOR}"
  PATH_LINE="export PATH=\"\$HOME/.local/node${NODE_MAJOR}/bin:\$HOME/.local/bin:\$PATH\""

  mkdir -p "$HOME/.local/bin"
  export PATH="${NODE_LINK}/bin:${HOME}/.local/bin:${PATH}"

  (
    flock 9
    ensure_bashrc_path
    ensure_node
    ensure_pnpm
    ensure_openspec
    ensure_uv_tools
    ensure_betterleaks
  ) 9>"$HOME/.local/.env-setup.lock"

  hash -r
  cd "$REPO_ROOT"
  CI=true pnpm install --frozen-lockfile
  pre-commit install --install-hooks
}

main "$@"
