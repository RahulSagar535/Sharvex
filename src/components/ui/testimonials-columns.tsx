import React from "react";
import { motion } from "motion/react";

export type Testimonial = {
  text: string;
  image: string;
  name: string;
  role: string;
};

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) => {
  return (
    <div
      className={props.className}
      style={{
        width: "360px",
        flexShrink: 0,
        height: "700px",
        overflow: "hidden",
      }}
    >
      <motion.div
        animate={{ y: ["0%", "-50%"] }}
        transition={{
          duration: props.duration ?? 15,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        style={{ display: "flex", flexDirection: "column", gap: "24px" }}
      >
        {[...new Array(2)].map((_, index) => (
          <React.Fragment key={index}>
            {props.testimonials.map(({ text, image, name, role }, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "28px",
                  padding: "32px",
                  border: "1px solid rgba(0,0,0,0.06)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                  width: "360px",
                  boxSizing: "border-box",
                }}
              >
                <p
                  style={{
                    fontSize: "16px",
                    lineHeight: "1.8",
                    color: "rgba(0,0,0,0.78)",
                    margin: "0 0 24px 0",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {text}
                </p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                  }}
                >
                  <img
                    src={image}
                    alt={name}
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "#0b1020",
                        letterSpacing: "-0.02em",
                        lineHeight: 1.3,
                      }}
                    >
                      {name}
                    </p>
                    <p
                      style={{
                        margin: "3px 0 0",
                        fontSize: "13px",
                        color: "rgba(0,0,0,0.45)",
                        lineHeight: 1.4,
                      }}
                    >
                      {role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};
