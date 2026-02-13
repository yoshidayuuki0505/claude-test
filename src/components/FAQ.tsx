"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const faqs = [
  {
    q: "導入にはどのくらいの期間がかかりますか？",
    a: "最短3日で基本的なチャットボットの運用を開始できます。FAQ データの整備状況やカスタマイズの要件によって変動しますが、標準的な導入は2週間程度です。",
  },
  {
    q: "既存のシステムと連携できますか？",
    a: "はい。主要なCRM（Salesforce、HubSpot等）、チャットツール（Slack、Teams等）、電話システムとのAPI連携に対応しています。カスタム連携も開発可能です。",
  },
  {
    q: "AIの回答精度はどのくらいですか？",
    a: "導入企業の平均で95%以上の回答精度を実現しています。運用開始後もAIモデルは継続的に学習し、精度は向上し続けます。",
  },
  {
    q: "セキュリティ対策について教えてください",
    a: "ISO27001認証を取得しており、データは国内データセンターで暗号化して保管しています。通信はすべてTLS暗号化を使用し、定期的な脆弱性診断も実施しています。",
  },
  {
    q: "無料トライアルはありますか？",
    a: "はい。スタータープランを14日間無料でお試しいただけます。クレジットカードの登録は不要です。トライアル期間中もフルサポートをご利用いただけます。",
  },
  {
    q: "解約はいつでもできますか？",
    a: "はい。最低契約期間はなく、いつでも解約可能です。解約後もデータは30日間保持されますので、再開も容易に行えます。",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-primary-500 tracking-widest uppercase mb-3">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            よくある質問
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-3"
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="border border-slate-200 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-slate-50 transition-colors"
              >
                <span className="font-medium text-slate-900 pr-4">
                  {faq.q}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-slate-400 shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
