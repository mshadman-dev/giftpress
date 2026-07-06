import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ProductCard from "./ProductCard";
import { products } from "../data/products";
import { fadeUp, staggerContainer } from "../animations";

export default function Bestsellers() {
  const bestsellers = products.slice(0, 6);

  return (
    <motion.section
      className="container-lux py-24"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
    >
      <div className="flex items-end justify-between gap-6 flex-wrap">
        <SectionHeading
          align="left"
          eyebrow="Loved by customers"
          title="Our bestsellers"
        />
        <Link
          to="/shop"
          className="text-sm text-emerald-deep hover:text-gold inline-flex items-center gap-2"
        >
          View entire shop <ArrowRight size={14} />
        </Link>
      </div>

      <motion.div
        className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.14 }}
      >
        {bestsellers.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </motion.div>
    </motion.section>
  );
}
