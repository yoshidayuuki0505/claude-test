"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const cases = [
  {
    quote:
      "導入後3ヶ月で問い合わせ対応コストが60%削減。顧客満足度も大幅に向上しました。",
    company: "株式会社テクノコマース",
    person: "カスタマーサクセス部 部長",
    industry: "EC・通販",
    metric: "コスト60%削減",
  },
  {
    quote:
      "24時間対応が実現し、お客様からの信頼が大きく向上。AIの回答精度にも驚いています。",
    company: "みらい銀行",
    person: "デジタル推進部 マネージャー",
    industry: "金融",
    metric: "満足度45%向上",
  },
  {
    quote:
      "多言語対応により、外国人患者様への案内がスムーズになりました。スタッフの負担も軽減されています。",
    company: "ヘルスケアプラス株式会社",
    person: "情報システム部 部長",
    industry: "医療・ヘルスケア",
    metric: "対応時間70%短縮",
  },
];

export default function CaseStudies() {
  return (
    <section id="cases" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-primary-500 tracking-widest uppercase mb-3">
            Case Studies
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            導入事例
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            AIサポートプロを導入いただいた企業様の声をご紹介します。
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {cases.map((c) => (
            <motion.div
              key={c.company}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl border border-slate-100 p-8 flex flex-col"
            >
              <Quote size={32} className="text-primary-200 mb-4" />
              <p className="text-slate-700 leading-relaxed mb-6 flex-1">
                {c.quote}
              </p>
              <div className="border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-900 text-sm">
                      {c.company}
                    </div>
                    <div className="text-xs text-slate-500">{c.person}</div>
                  </div>
                  <span className="text-xs font-medium bg-primary-50 text-primary-600 px-3 py-1 rounded-full">
                    {c.metric}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
