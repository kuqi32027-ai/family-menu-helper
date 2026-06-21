# 家庭点菜小工具

一个基于 Vue 3 + Vite + JavaScript 的家庭日常点菜工具。第一版只做前端，不需要登录、支付、桌号、备注、数据库或后端服务。

## 功能说明

- 浏览本地家常菜示例
- 按分类筛选：全部、荤菜、素菜、汤类、主食、快手菜、下饭菜、清淡菜
- 手动添加自家菜品到菜库，数据保存在当前浏览器的 localStorage
- 将菜品加入今日菜单，同一道菜不会重复加入
- 支持随机一道菜、随机两菜一汤、随机三道家常菜
- 自动汇总今日菜单所需食材，并合并重复食材
- 支持复制食材清单
- 支持生成“今日菜单和买菜清单”页面内容，不会自动启动打印机
- 支持部署成静态网页，手机直接点击链接打开

## 本地运行

```bash
npm install
npm run dev
```

如果 PowerShell 拦截 `npm`，可以使用：

```bash
npm.cmd install
npm.cmd run dev
```

启动后根据终端提示访问本地地址，通常是：

```text
http://localhost:5173/
```

## 生成上线文件

```bash
npm run build
```

如果使用 `npm.cmd`：

```bash
npm.cmd run build
```

构建完成后会生成 `dist/` 目录。这个目录就是可以部署的静态网页文件。

## 手机直接点击链接使用

推荐把项目部署到静态网站托管平台，例如 Vercel、Netlify、Cloudflare Pages、GitHub Pages，或其他支持静态网页的托管服务。

通用部署配置：

```text
Build Command: npm run build
Output Directory: dist
```

部署成功后，平台会提供一个 HTTPS 链接。手机直接点击这个链接即可打开，不需要电脑启动开发服务。

## 添加到手机桌面

项目已添加 `manifest.webmanifest` 和本地图标。部署后可以在手机浏览器中添加到主屏幕：

- iPhone Safari：打开网页，点击分享按钮，选择“添加到主屏幕”
- Android Chrome：打开网页，点击菜单，选择“添加到主屏幕”或“安装应用”

## 数据保存说明

手动添加的菜品保存在当前浏览器的 localStorage 中：

- 同一台手机、同一个浏览器会保留自定义菜品
- 换手机、换浏览器、清理浏览器数据后，自定义菜品不会自动同步
- 如果后续需要多台手机共享菜库，需要再增加后端或云端存储

## 图片说明

当前版本先使用本地内联占位图，不请求外部图片资源。后续替换真实菜品图片时，建议按以下菜名准备图片：

- 番茄炒蛋
- 青椒肉丝
- 可乐鸡翅
- 蒜蓉西兰花
- 酸辣土豆丝
- 冬瓜排骨汤
- 紫菜蛋花汤
- 南瓜小米粥
- 扬州炒饭
- 麻婆豆腐
- 鱼香茄子
- 清炒荷兰豆
- 香菇青菜
- 葱油拌面
- 黄瓜炒鸡蛋
- 红烧肉
- 玉米胡萝卜汤
- 白菜豆腐煲

## 项目结构

```text
src/
├── main.js
├── App.vue
├── data/
│   └── dishes.js
├── components/
│   ├── AddDishForm.vue
│   ├── CategoryTabs.vue
│   ├── DishCard.vue
│   ├── RandomMenu.vue
│   ├── TodayMenu.vue
│   └── IngredientList.vue
public/
├── app-icon.svg
└── manifest.webmanifest
```
