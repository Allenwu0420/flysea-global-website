FLYSEA GLOBAL — GitHub Pages 安装说明

1. 将 quote.html 和 contact.html 上传到网站仓库根目录（与 index.html 同级）。
2. 产品详情页中保留原有 class 和样式，只修改两个按钮的 href。
   如果详情页在根目录：
   href="./quote.html?model=160"
   href="./contact.html"
   如果详情页在 products/ 子目录：
   href="../quote.html?model=160"
   href="../contact.html"
   每个产品替换为对应型号即可。
   使用 flyseaglobal.com 自定义域名时也可以使用 /quote.html?model=160 和 /contact.html。
3. 两个页面未配置 Formspree 时，表单会打开客户的默认邮件软件，生成预填的询价邮件。客户必须手动发送；没有配置邮件软件的客户可直接复制页面中的邮箱地址。
4. 若想直接在网页提交而无需邮件软件：在 https://formspree.io/ 创建两个表单并配置接收邮箱 allen@flyseaglobal.com。
   在 quote.html 中将 https://formspree.io/f/YOUR_QUOTE_FORM_ID 替换成实际 endpoint。
   在 contact.html 中将 https://formspree.io/f/YOUR_CONTACT_FORM_ID 替换成实际 endpoint。
   配置后页面将直接 POST 至 Formspree，不再打开邮件软件。
5. 部署后测试按钮、自动填入型号、手机显示和实际收件。未配置的 Formspree endpoint 无法接收表单；本包没有替你注册服务或部署网站。
6. 如有隐私政策页面，建议添加链接并说明客户信息的处理方式。
