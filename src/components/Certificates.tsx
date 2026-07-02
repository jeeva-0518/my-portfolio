/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Certification } from "../types";
import { Award, ExternalLink, ShieldCheck } from "lucide-react";

interface CertificatesProps {
  items: Certification[];
}

export default function Certificates({ items }: CertificatesProps) {
  return (
    <div className="w-full flex flex-col gap-8 select-none">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="relative rounded-2xl p-5 bg-[#0e0e0e]/75 backdrop-blur-md border border-white/5 hover:border-white/10 transition-all duration-300 group overflow-hidden flex flex-col justify-between"
            style={{
              boxShadow: `0 4px 30px rgba(0, 0, 0, 0.4), inset 0 0 1px ${cert.color}`
            }}
          >
            {/* Ambient Back Glow */}
            <div
              className="absolute -top-12 -right-12 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
              style={{ backgroundColor: cert.color.replace("0.4", "0.8") }}
            />

            <div>
              {/* Card Header with Glowing Icon */}
              <div className="flex justify-between items-start mb-4">
                <div
                  className="p-2.5 rounded-lg border border-white/5"
                  style={{ backgroundColor: cert.color }}
                >
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div className="text-[10px] font-mono tracking-wider text-muted flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyber-cyan" />
                  <span>VERIFIED ID</span>
                </div>
              </div>

              {/* Certificate Image preview overlayed softly */}
              <div className="relative h-28 w-full rounded-lg overflow-hidden mb-4 border border-white/5">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover filter brightness-75 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] to-transparent" />
              </div>

              {/* Title & Issuer details */}
              <h4 className="text-base font-display italic text-white mb-1 group-hover:text-white transition-colors duration-200">
                {cert.title}
              </h4>
              <p className="text-xs font-mono text-white/50 mb-3 uppercase tracking-wider">
                {cert.issuer}
              </p>
            </div>

            {/* Bottom info */}
            <div className="flex justify-between items-center pt-3 border-t border-white/5 text-[11px] font-mono text-muted">
              <span>{cert.date}</span>
              <span className="flex items-center gap-1 text-cyber-blue group-hover:underline cursor-pointer">
                View cert <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
