{ pkgs ? import (fetchTarball "https://github.com/NixOS/nixpkgs/archive/64ac961a07ffd23b52f06ae9f6e6fc84dad7906e.tar.gz") {} }:

pkgs.mkShell {
    buildInputs = with pkgs; [
        nodejs_24
    ];
}
