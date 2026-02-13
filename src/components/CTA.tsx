"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

export default function CTA() {
  return (
    <section id="cta" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-3xl px-8 py-16 md:px-16 md:py-20 text-center text-white"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            AIカスタマーサポートを、
            <br className="hidden sm:block" />
            今すぐ始めましょう
          </h2>
          <p className="text-lg text-white/70 max-w-xl mx-auto mb-10">
            14日間の無料トライアルで、AIの力を体験してください。
            <br className="hidden sm:block" />
            クレジットカード不要。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="px-8 py-3.5 bg-white text-primary-600 font-medium rounded-full hover:bg-slate-50 transition-all hover:-translate-y-0.5 shadow-lg"
            >
              無料トライアルを始める
            </a>
            <a
              href="#"
              className="px-8 py-3.5 border border-white/40 text-white font-medium rounded-full hover:bg-white/10 transition-all"
            >
              お問い合わせ
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
