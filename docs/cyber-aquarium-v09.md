# 赛博鱼缸图文复刻指南 · V09

[官网图文指南](https://i2kai.com/showcase/cyber-aquarium/v09/) · [分阶段元器件、接线和成本](https://i2kai.com/showcase/cyber-aquarium/materials/) · [图册 PDF](https://i2kai.com/projects/cyber-aquarium/v08/build-atlas.pdf)

## 1. 备料与接线

基础样机用 ESP32-C3 SuperMini（4 MiB）、1.44 英寸 ST7735（128 × 128，8 针）、七根杜邦线和一根 USB-C 数据线。分光件可选 25.4 mm 玻璃棱镜，或 0.5 mm 透明 PET 和透明胶带。体感、音效、主题键、打印外壳按需要加。

![CA-01 基础版顺序线束，屏幕端点从 GND 到 BLK](https://i2kai.com/projects/cyber-aquarium/v09/ca01-lcd-harness.svg)

| 屏幕丝印 | 接 SuperMini | 说明 |
| --- | --- | --- |
| GND | GND | 共地 |
| VCC | 同源 USB 5V | 仅适用于本指南的 3.3–5 V 屏模块 |
| SCL | GPIO5 | SPI 时钟 |
| SDA | GPIO6 | SPI 数据 |
| RES | GPIO7 | 复位 |
| DC | GPIO10 | 数据与命令选择 |
| CS | GPIO20 | 片选 |
| BLK | 悬空 | 本款屏模块默认背光 |

断电接线，按实物丝印核对所有端点。5V 只接屏模块的 VCC。以上对应 2026-12-15 起的 CA-01 顺序线束。已有匹配固件的板，通电后先确认裸屏画面和方向，再接音效或体感模块。

## 2. 自剪 PET 并检查成像

![屏幕亮区测量范围，观察者面向前沿](https://i2kai.com/projects/cyber-aquarium/v09/pet-visible-area.svg)

1. 测量亮区横宽与前后深度，填进[裁切计算器](https://i2kai.com/showcase/cyber-aquarium/pet/)。复刻现有棱镜外尺寸时直接套用 25.4 mm。
2. 按实际大小打印[七片盒 A4 纸样](https://i2kai.com/projects/cyber-aquarium/v09/pet-seven-panel-25.4mm-a4.pdf)。先量出纸上的 50 mm 校准线，再按外轮廓划线、剪裁，并标记每片名称。
3. 左右板先夹住斜片，斜片上沿朝观察者。补上前后板，再装顶底板。底板先用可拆式胶带固定，观察有无底板的重影差别。
4. 屏幕朝上，把分光件放到亮区中央，从正面观察。看不到鱼影时，先确认裸屏有画面，再查斜片角度、方向和遮挡。

| 25.4 mm 外尺寸、板厚 0.5 mm | 裁切尺寸 | 数量 |
| --- | --- | ---: |
| 顶板、底板 | 25.4 × 25.4 mm | 2 |
| 左侧板、右侧板 | 25.4 × 24.4 mm | 2 |
| 前板、后板 | 24.4 × 24.4 mm | 2 |
| 45° 分光片 | 24.2 × 33.61 mm | 1 |

成品外高等于外深。以宽 W、深 D、板厚 t 计算，反射片宽为 W − 2t − 2 × 每侧间隙，长为 √2 × (D − 2t) − 2 × 每端修短。默认每侧 0.1 mm、每端 0.45 mm。亮度和重影待七片实物复核。较早的开放式试剪用[三片 A4 纸样](https://i2kai.com/projects/cyber-aquarium/v08/pet-cutting-template-a4.pdf)。

## 3. 外壳试装

![无音频版外壳 CAD 爆炸图](https://i2kai.com/projects/cyber-aquarium/v08/05a-exploded.webp)

使用同一版上下壳。先试装带线主控，确认 USB 开口、压边固定与批头通道，再放屏、理线和试合盖。光学件最后放。分别见[无音频版组装](https://i2kai.com/projects/cyber-aquarium/v08/05a-assembly.webp)和[插卡音频版组装](https://i2kai.com/projects/cyber-aquarium/v08/05b-assembly.webp)。装配图由 CAD 派生，两套外壳待整机试装。R1B 尚未下单。

## 4. 核对固件并烧录

![ESP Tool 三行 BIN 与 Flash 地址示意](https://i2kai.com/projects/cyber-aquarium/v09/esptool-file-rows.svg)

[下载 CA-01 1.3.0 固件 ZIP](https://github.com/LuoYaoSheng/i2kai-site/releases/download/aquarium-v09/cyber-aquarium-ca01-dfplayer-1.3.0.zip) · [SHA-256 校验文件](https://github.com/LuoYaoSheng/i2kai-site/releases/download/aquarium-v09/SHA256SUMS.txt)

适用于 ESP32-C3 SuperMini（4 MiB）、1.44 英寸 ST7735 和上图 CA-01 顺序线束。基础、三轴体感和 DFPlayer Mini 插卡音效版共用此固件。旧线束、数字功放、蜂鸣器、R1B 和 T2c 使用各自的固件。

1. 校验并解压 ZIP。空板需要三行文件，依次是 `bootloader.bin @ 0x0000`、`partition-table.bin @ 0x8000` 和 `app.bin @ 0x10000`。已有设备先备份，确认分区相同再单写应用。
2. 用桌面 Chrome 或 Edge 打开 [Espressif ESP Tool](https://espressif.github.io/esptool-js/)，接 USB 数据线。在 Program 区选 115200，点 Connect，核对芯片为 ESP32-C3。
3. 用 Add File 填入所需镜像及地址。Flash Mode、Frequency 和 Size 均选 keep，Erase all 留空。点 Program，确认每个所选文件都出现 `Hash of data verified.`。
4. 点 Disconnect，松开 BOOT 后按 RESET。看到裸屏持续显示鱼群后，拔掉 USB 再插回，确认鱼群自动出现。需要核对镜像时，在 Console 启动日志里找 `App version: 1.3.0` 和 `ELF file SHA256: ad3b4adc5...`。
5. 装了 DFPlayer 时，把包内 `TF/MP3` 复制到 TF 卡根目录，断电装卡后检查水声和主题音效。

公开包的应用镜像已通过 CA-01 台架烧录和试听。整包网页写入与空板冷启动待实板复测。

[完整烧录图文与故障排查](https://i2kai.com/showcase/cyber-aquarium/flash/) · [高清图与表格 ZIP](https://i2kai.com/projects/cyber-aquarium/v08/build-reference.zip)
