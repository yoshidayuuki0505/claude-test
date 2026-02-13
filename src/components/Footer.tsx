const footerLinks = [
  {
    title: "プロダクト",
    links: ["サービス一覧", "料金プラン", "導入事例", "APIドキュメント"],
  },
  {
    title: "会社情報",
    links: ["会社概要", "採用情報", "ブログ", "お問い合わせ"],
  },
  {
    title: "法務",
    links: [
      "プライバシーポリシー",
      "利用規約",
      "特定商取引法に基づく表示",
      "セキュリティ",
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <a href="#" className="text-xl font-bold text-white">
              AI<span className="text-primary-400">サポートプロ</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed">
              AIが変える、顧客体験のすべて。
              <br />
              次世代のカスタマーサポートを。
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-white text-sm font-medium mb-4">
                {group.title}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-6 text-center text-sm">
          &copy; 2026 AIサポートプロ株式会社 All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
