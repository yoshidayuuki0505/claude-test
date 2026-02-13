"use client";

import { motion } from "framer-motion";
import { MessageSquare, PhoneCall, BarChart3 } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const services = [
  {
    icon: MessageSquare,
    title: "AIチャットボット",
    description:
      "自然言語処理を活用した高精度なチャットボット。お客様の質問に24時間即座に回答します。",
  },
  {
    icon: PhoneCall,
    title: "AI電話対応",
    description:
      "音声認識と生成AIによる自動電話対応。複雑な問い合わせも自然な会話で解決します。",
  },
  {
    icon: BarChart3,
    title: "分析ダッシュボード",
    description:
      "問い合わせデータをリアルタイム分析。顧客インサイトを可視化し改善に活用できます。",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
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
            Services
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            サービス紹介
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            AIを活用した3つのソリューションで、カスタマーサポートを革新します。
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="group bg-white rounded-2xl border border-slate-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-primary-50 text-primary-500 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
