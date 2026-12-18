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

公开 BIN 包待实机复测与许可确认。已有匹配包时，解压整个 ZIP，查看 `flash-manifest.json` 并核对芯片、Flash 容量和地址。这个 CA-01 完整安装示例为 `bootloader.bin @ 0x0000`、`partition-table.bin @ 0x8000`、`app.bin @ 0x10000`，其他板型用其匹配的清单。

1. 用桌面 Chrome 或 Edge 打开 [Espressif ESP Tool](https://espressif.github.io/esptool-js/)，接 USB 数据线，在 Program 区点 Connect。
2. 确认端口与芯片，逐行添加 BIN 和地址。已有设备先备份，保留 Erase all 未勾选，再点 Program。
3. 等写入和校验完成，断开网页串口。松开 BOOT 后按 RESET，再拔插 USB 检查冷启动。先验裸屏；选装部件逐项检查。

[完整烧录截图与排查](https://i2kai.com/showcase/cyber-aquarium/flash/) · [高清图与表格 ZIP](https://i2kai.com/projects/cyber-aquarium/v08/build-reference.zip)
