# A Control Center

__!WARNING__
> This proyect is a proof of concept build on React, Shadcn, React Router, Tauri and Rust as a possible remplace of [rogcc](https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fasus-linux.org%2Fimages%2Fguides%2Fgui-fancurve.png&f=1&nofb=1&ipt=5faae79224e5e7f09b0a24f95f9aa70c27fda1083de3785ed7d37f5ce018fa29)

- [Why a-control-center](#why-a-control-center)
  - [Interface](#interface)
  - [Proyect dependencies](#proyect-dependencies)



## Why a-control-center
This project began as a proof of concept to improve the rog-gui user interface of the [Asus Linux project](https://asus-linux.org/). However, after discussing it with developers in the community, webkitgtk has an undesirable behavior: when the app starts, it launches the dedicated graphics card, which is a drawback for the future focus of the project, as it is necessary to ensure that laptops with two graphics cards do not unnecessarily turn on the dgpu.

Therefore, some alternatives are being evaluated, such as Dioxus, Freya, Flutter, etc., with Flutter being the best candidate. If you are reading this, you can take advantage of the project and get an idea of the basic functions in Tauri. Also, feel free to use the project in other projects or continue it. Perhaps in the future, if WebKitGTK improves, it would be resumed, since the logic part will surely be in Rust, making it easier to port.

## Interface

You can see the user interface proposed

### Light theme
![Light theme](docs/images/light-theme.png)

### Home
![Home](docs/images/home.png)

### Armoury settings
![Armoury settings](docs/images/armoury-settings.png)

### App Settings
![Settings](docs/images/settings.png)

## Proyect dependencies

You should install pnpm, tauri and rust utils to run it.

### Example on Fedora

```sh
sudo dnf install webkit2gtk4.1-devel \
  openssl-devel \
  curl \
  wget \
  file \
  libappindicator-gtk3-devel \
  librsvg2-devel \
  libxdo-devel \
  pnpm \
  rust cargo clippy rustfmt rust-src
sudo dnf group install "c-development"
```

Read [Tauri](https://tauri.app/start/prerequisites/) docs to get more info.
