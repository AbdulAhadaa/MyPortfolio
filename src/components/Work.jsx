import { useEffect, useRef, useState } from "react"
import { data } from "../data/data"
import { HiArrowNarrowRight, HiExternalLink } from "react-icons/hi"
import "./Work.css"

const featured = data.find((item) => item.featured) || data[0]
const others = data.filter((item) => item.id !== featured.id)

const Work = () => {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="work-section bg-black w-full text-gray-200 py-20" name="work" ref={sectionRef}>
      <div className="relative max-w-[1200px] mx-auto px-4 md:px-8">

        <div className={`pb-14 work-reveal ${visible ? "is-visible" : ""}`}>
          <p className="text-4xl font-bold inline border-b-4 text-gray-100 border-pink-600 pb-2">
            Selected Work
          </p>
          <p className="py-6 text-gray-400 max-w-2xl">
            Production products I built end-to-end — framed as brief, build, and proof.
          </p>
        </div>

        {/* Featured case study */}
        <article
          className={`work-featured work-reveal mb-16 ${visible ? "is-visible" : ""}`}
          style={{ transitionDelay: visible ? "80ms" : "0ms" }}
        >
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <a
              href={featured.live}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
              aria-label={`Open ${featured.name}`}
            >
              <div className="work-browser">
                <div className="work-browser__bar">
                  <span className="work-browser__dot" />
                  <span className="work-browser__dot" />
                  <span className="work-browser__dot" />
                  <span className="work-browser__url">{featured.live.replace(/^https?:\/\//, "")}</span>
                </div>
                <div className="work-browser__viewport">
                  <img src={featured.image} alt={featured.name} />
                </div>
              </div>
            </a>

            <div>
              <span className="work-chip mb-4">{featured.tag}</span>
              <h3 className="text-2xl md:text-3xl font-bold text-white mt-4 mb-6 leading-tight">
                {featured.name}
              </h3>

              <div className="space-y-5 mb-7">
                <div className="work-step">
                  <span className="work-step__num">01</span>
                  <div>
                    <p className="work-step__label">Brief</p>
                    <p className="work-step__text">{featured.problem}</p>
                  </div>
                </div>
                <div className="work-step">
                  <span className="work-step__num">02</span>
                  <div>
                    <p className="work-step__label">Build</p>
                    <p className="work-step__text">{featured.build}</p>
                  </div>
                </div>
                <div className="work-step">
                  <span className="work-step__num">03</span>
                  <div>
                    <p className="work-step__label">Proof</p>
                    <p className="work-step__text">{featured.outcome}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-7">
                {featured.metrics.map((metric) => (
                  <div key={metric.label} className="work-metric">
                    <span className="work-metric__value">{metric.value}</span>
                    <span className="work-metric__label">{metric.label}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mb-7">
                {featured.stack.map((tech) => (
                  <span key={tech} className="work-chip">{tech}</span>
                ))}
              </div>

              <a href={featured.live} target="_blank" rel="noopener noreferrer">
                <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-pink-600 hover:bg-pink-500 text-white text-sm font-semibold rounded-lg transition-colors duration-200 group/btn">
                  View Live Product
                  <HiExternalLink className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
              </a>
            </div>
          </div>
        </article>

        {/* Supporting projects */}
        <div className={`mb-6 work-reveal ${visible ? "is-visible" : ""}`} style={{ transitionDelay: visible ? "160ms" : "0ms" }}>
          <h4 className="text-lg font-semibold text-gray-200">More shipped products</h4>
          <p className="text-sm text-gray-500 mt-1">Each one live in production with a clear problem and outcome.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {others.map((item, index) => (
            <article
              key={item.id}
              className={`work-card work-reveal ${visible ? "is-visible" : ""}`}
              style={{ transitionDelay: visible ? `${220 + index * 90}ms` : "0ms" }}
            >
              <div className="work-card__media">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="p-5 flex flex-col flex-1">
                <span className="work-chip self-start mb-3">{item.tag}</span>
                <h3 className="text-lg font-bold text-white mb-2 leading-snug group-hover:text-pink-300">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-400 mb-4 line-clamp-3">{item.outcome}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {item.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className="work-chip">{tech}</span>
                  ))}
                </div>

                <div className="mt-auto">
                  {item.live && item.live !== "#" ? (
                    <a href={item.live} target="_blank" rel="noopener noreferrer">
                      <button className="inline-flex items-center gap-2 px-4 py-2 bg-pink-600 hover:bg-pink-500 text-white text-sm font-semibold rounded-lg transition-colors duration-200 group/btn">
                        Live Demo
                        <HiArrowNarrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 border border-gray-700 text-gray-500 text-sm rounded-lg">
                      Private Project
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Work
