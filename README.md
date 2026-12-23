# 生日祝福纪念网页

一份以「花海日落」为背景、以信纸和音乐为主体的静态纪念网页。没有任何后端、数据库、登录或第三方付费服务，可直接部署到 GitHub Pages。

目前信纸显示的是占位提示，尚未写入真正的信件内容。

## 当前访问地址

- 固定网址：<https://tudoujuaner.github.io/birthday-letter/>
- GitHub 仓库：<https://github.com/tudoujuaner/birthday-letter>
- GitHub Pages 已开启，并已启用 HTTPS。

以后只修改 `letter.js` 并提交时，这个网址不会改变，已经指向它的二维码也不需要重新生成。

## 一、文件说明

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面骨架：背景层、信纸、音乐按钮、YouTube 备用入口。 |
| `styles.css` | 全部视觉样式：背景铺满方式、信纸质感、字体排版、手机适配。 |
| `script.js` | 渲染信件文字；加载 YouTube 官方 IFrame 播放器并实现播放/暂停与循环。 |
| `letter.js` | **唯一需要修改的信件内容文件。** |
| `assets/friends-sunset.png` | 用户提供的原始背景图（1672 × 941），本地引用，不依赖外链。 |
| `.nojekyll` | 告诉 GitHub Pages 不要用 Jekyll 处理这些静态文件。 |
| `README.md` | 本说明。 |

## 二、只在网页上修改信件

1. 打开 `letter.js`。
2. 把下面两个反引号（`` ` ``）之间的占位文字，替换成完整信件。
3. 段落之间空一行；一个段落内部的换行会原样保留。
4. 保留文件开头和结尾的代码，**不要删除反引号**。
5. 在 GitHub 仓库中提交这次修改。

示例：

```js
window.LETTER_TEXT = `第一段文字。

第二段文字。`;

```

页面会自动把空行分段、把普通换行保留为段内换行，不需要再改 HTML、CSS 或 JS。

> 信件中请避免出现反引号 `` ` `` 或 `${`（这两个是 JavaScript 模板字符串的特殊符号）。日常中文、英文、数字、标点、表情符号都可以正常使用。

提交后，GitHub Pages 通常会在 1–2 分钟内自动重新发布；刷新网页即可看到新信。若短时间内仍是旧内容，等待几分钟并强制刷新（电脑端 `Ctrl + F5`）。

**只改 `letter.js` 时，网址不会变，因此已经制作好的二维码不需要重新生成。**

## 三、部署到 GitHub Pages

### 方法 A：网页上传（最简单，不需要安装任何工具）

1. 登录 GitHub，点击右上角 **+** → **New repository**。
2. Repository name 填 `birthday-letter`（也可以换成别的英文名），可见性选择 **Public**，不要勾选 “Add a README file”，然后点击 **Create repository**。
3. 在新仓库页面点击 **Add file** → **Upload files**。
4. 打开本项目文件夹 `birthday-letter`，选中里面的**全部文件和文件夹**（`index.html`、`styles.css`、`script.js`、`letter.js`、`.nojekyll`、`assets` 文件夹）一起拖入上传区域。`README.md` 可传可不传。
   - 请确保 `index.html` 位于仓库最外层；不要出现 `birthday-letter/birthday-letter/index.html` 这种两层目录。
   - Windows 资源管理器默认可能不显示 `.nojekyll`；可以通过“查看 → 显示 → 隐藏的项目”让它显示，或者忽略它（不影响网站运行）。
5. 填写提交说明，点击 **Commit changes**。
6. 进入仓库的 **Settings** → **Pages**。
7. 在 **Build and deployment** 下，Source 选择 **Deploy from a branch**；Branch 选择 **main**，目录选择 **/ (root)**，点击 **Save**。
8. 等待约 1–3 分钟，刷新 Pages 页面，顶部会出现访问地址：
   - 仓库名是 `birthday-letter` 时：`https://<你的GitHub用户名>.github.io/birthday-letter/`
   - 仓库名恰好是 `<你的GitHub用户名>.github.io` 时：`https://<你的GitHub用户名>.github.io/`
9. 在 Pages 页面确认 **Enforce HTTPS** 可用并勾选，最终使用 HTTPS 地址。

这个地址由“GitHub 用户名 + 仓库名”决定。只要不改仓库名、不迁移仓库、不关闭 Pages，网页地址就固定不变。

### 方法 B：如果之后愿意用 Git 命令

本机已经装好 Git 与 GitHub CLI，但还需要登录你的 GitHub 账号。登录并创建仓库后，下面这些步骤可以完成推送和开启 Pages（在 `birthday-letter` 文件夹中执行）：

```powershell
gh auth login
gh repo create birthday-letter --public --source=. --remote=origin --push
gh api repos/{owner}/{repo}/pages -X PUT -F "source[branch]=main" -f "source[path]=/"
```

如果使用这个方法，需要先在项目目录里执行 `git init -b main` 并做一次本地提交；网页上传方法则不需要。

## 四、音乐说明

- 播放器使用 YouTube 官方 IFrame API，视频 ID 为 `9vT5ni5WDCY`（周深《小美满》官方音乐视频）。
- 进入页面不会自动播放；必须先点击左下角的“播放音乐”。
- 点击后会隐藏 YouTube 画面，只播放声音；按钮切换为“暂停音乐”。
- 已启用 YouTube 的循环参数，并额外处理播放结束事件，尽可能实现循环。
- 播放器本身被藏在画面外，不改变背景和信纸布局。
- 如果脚本加载超时、视频禁止嵌入或播放器报错，按钮会显示“音乐暂不可用”，旁边出现“在 YouTube 打开”备用入口。
- 微信、QQ 等内置浏览器对第三方媒体播放和自动播放的限制较多；页面布局与按钮会正常适配，但能否直接播放仍取决于当前网络和浏览器限制。YouTube 在某些网络环境下无法访问，则备用入口也只能跳转到 YouTube 官网，需要相应网络环境才能播放。

## 五、本地预览

- 直接双击 `index.html` 就能看到背景、信纸和当前信件内容，适合检查版式。
- 如果希望完整测试 YouTube 嵌入，建议在项目目录启动一个本地静态服务器后再访问：

```powershell
python -m http.server 8000
```

然后打开 `http://localhost:8000/`。本地页面路径与 GitHub Pages 上的路径结构一致。

## 六、设计取舍

背景是一张横向风景图，页面用 `background-size: cover` 铺满浏览器，不替换、不重新生成图片，并把视觉重心放在照片中央偏下的人物区域。信纸位于中央偏上，最高不超过视口高度的约 62%，留出下方空间，避免挡住花海中起舞的两位老人；信件较长时在信纸内部滚动，保持人物区域始终可见。

二维码建议在最终获得 HTTPS 地址后再生成一次。以后只更新 `letter.js` 不会改变地址，二维码可以长期使用。
