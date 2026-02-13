"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

const stats = [
  { value: "500社+", label: "導入企業" },
  { value: "98%", label: "顧客満足度" },
  { value: "12言語", label: "対応言語" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-blue-50 overflow-hidden pt-16">
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary-200 opacity-20 blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-accent-400 opacity-10 blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="inline-block text-sm font-medium text-primary-500 bg-primary-50 border border-primary-100 rounded-full px-4 py-1.5 mb-6"
          >
            次世代AIカスタマーサポート
          </motion.span>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6"
          >
            AIが変える、
            <br />
            <span className="text-primary-500">顧客体験</span>のすべて。
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            24時間365日、自然な対話でお客様の課題を即座に解決。
            <br className="hidden sm:block" />
            導入企業の顧客満足度が平均40%向上しています。
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <a
              href="#cta"
              className="px-8 py-3.5 bg-primary-500 text-white font-medium rounded-full hover:bg-primary-600 transition-all hover:-translate-y-0.5 shadow-lg shadow-primary-500/25"
            >
              無料で始める
            </a>
            <a
              href="#services"
              className="px-8 py-3.5 border border-slate-300 text-slate-700 font-medium rounded-full hover:border-primary-300 hover:text-primary-500 transition-all"
            >
              詳しく見る
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-8 sm:gap-12"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-slate-900">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
