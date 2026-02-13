"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Globe, Users } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const features = [
  {
    icon: Zap,
    title: "即時導入",
    description: "最短3日で運用開始。既存システムとの連携もスムーズに行えます。",
  },
  {
    icon: Shield,
    title: "万全のセキュリティ",
    description:
      "ISO27001認証取得。データは国内サーバーで厳重に管理しています。",
  },
  {
    icon: Globe,
    title: "多言語対応",
    description:
      "日本語を含む12言語に対応。グローバル展開をしっかり支援します。",
  },
  {
    icon: Users,
    title: "有人連携",
    description:
      "AIが対応困難な案件は即座にオペレーターへエスカレーションします。",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28 bg-slate-50">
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
            Features
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            選ばれる理由
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            業界最高水準の回答精度95%を誇るAIエンジンと、安心のサポート体制。
          </p>
        </motion.div>

        {/* Highlight card */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-8 md:p-12 text-white text-center">
            <div className="text-5xl md:text-6xl font-bold mb-3">95%</div>
            <div className="text-xl md:text-2xl font-medium mb-2">
              業界最高水準の回答精度
            </div>
            <p className="text-white/70 max-w-xl mx-auto">
              独自開発のAIモデルが、お客様の意図を正確に理解。
              複雑な質問にも的確に回答し、オペレーターの負担を大幅に軽減します。
            </p>
          </div>
        </motion.div>

        {/* Feature grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-primary-50 text-primary-500 rounded-xl flex items-center justify-center mb-4">
                <feature.icon size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
