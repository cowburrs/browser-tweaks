{
  description = "Browser tweaks dev environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs =
    { self, nixpkgs, ... }:
    let
      system = "x86_64-linux";
      pkgs = nixpkgs.legacyPackages.${system};
    in
    {
      devShells.${system}.default = pkgs.mkShell {
        packages = with pkgs; [
          nodejs_26
          zip
          web-ext
          git
          android-tools
          typescript-language-server
        ];

        shellHook = ''
          export PS1="\n\[\033[1;32m\][nix-shell:\w]\$\[\033[0m\] "
          export PATH="$PWD/node_modules/.bin:$PATH"
          # echo "browser-tweaks shell: node $(node --version)"
        '';
      };
    };
}
