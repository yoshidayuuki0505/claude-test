"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const plans = [
  {
    name: "スターター",
    price: "¥29,800",
    period: "/月",
    description: "小規模チーム向け",
    highlighted: false,
    features: [
      "チャットボット 1つ",
      "月間 1,000対話",
      "メールサポート",
      "基本分析レポート",
    ],
  },
  {
    name: "ビジネス",
    price: "¥98,000",
    period: "/月",
    description: "成長企業に最適",
    highlighted: true,
    features: [
      "チャットボット 5つ",
      "月間 10,000対話",
      "優先サポート",
      "高度な分析レポート",
      "AI電話対応",
      "API連携",
    ],
  },
  {
    name: "エンタープライズ",
    price: "お問い合わせ",
    period: "",
    description: "大規模導入向け",
    highlighted: false,
    features: [
      "チャットボット 無制限",
      "対話数 無制限",
      "専任サポート",
      "カスタム分析",
      "AI電話対応",
      "カスタム開発対応",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28">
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
            Pricing
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            料金プラン
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            ビジネスの規模に合わせて、最適なプランをお選びください。
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8 items-start"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className={`relative rounded-2xl p-8 ${
                plan.highlighted
                  ? "bg-white border-2 border-primary-500 shadow-xl shadow-primary-500/10"
                  : "bg-white border border-slate-200"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-500 text-white text-sm font-medium px-4 py-1 rounded-full">
                  おすすめ
                </span>
              )}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  {plan.name}
                </h3>
                <p className="text-sm text-slate-500">{plan.description}</p>
              </div>
              <div className="mb-8">
                <span className="text-4xl font-bold text-slate-900">
                  {plan.price}
                </span>
                <span className="text-slate-500">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      size={18}
                      className="text-primary-500 mt-0.5 shrink-0"
                    />
                    <span className="text-sm text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`block text-center py-3 rounded-full font-medium transition-all ${
                  plan.highlighted
                    ? "bg-primary-500 text-white hover:bg-primary-600 shadow-lg shadow-primary-500/25"
                    : "border border-slate-300 text-slate-700 hover:border-primary-300 hover:text-primary-500"
                }`}
              >
                {plan.price === "お問い合わせ" ? "お問い合わせ" : "お申し込み"}
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
