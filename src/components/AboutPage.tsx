import React, { useState } from 'react'
import '../stylesheets/about.css'

const CDN = 'https://cdn.prod.website-files.com/6a017aab5e6bd1ba8a0e742e'
const CMS = 'https://cdn.prod.website-files.com/6a017aaf5e6bd1ba8a0e74f5'

const cornerVariants = [
  '',
  ' w-variant-184d5821-e27e-4abc-3885-0c4d5f7ac467',
  ' w-variant-63d23aba-50cc-94f6-ccbc-3a304f1f9855',
  ' w-variant-dc7e8987-a344-b981-5809-84a480bbcb55',
]

function Corners() {
  return (
    <div data-stroke="corner" className="g_corner_wrap">
      {cornerVariants.map((v, i) => (
        <div key={i} style={{ '--corner-size': 'var(--corner--small)' } as React.CSSProperties} className={'g_corner_item' + v}>
          <div className={'g_corner_el' + v}></div>
        </div>
      ))}
    </div>
  )
}

function ArrowIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 20 20" fill="none" className="u-svg">
      <path d="M4.16663 10H15.8333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
      <path d="M10 4.16602L15.8333 9.99935L10 15.8327" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    </svg>
  )
}

function ArrowFull({ variant = true }: { variant?: boolean }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 33 26" fill="none" aria-hidden="true" className={variant ? 'u-svg w-variant-1c3f028b-116e-d4eb-db7f-8484491bbf2e' : 'u-svg'}>
      <path d="M18 24.8437L31 12.8438L18 0.843749" stroke="currentColor" strokeWidth="var(--border-width--main)" vectorEffect="non-scaling-stroke"></path>
      <path d="M30.5 13L0 13" stroke="currentColor" strokeWidth="var(--border-width--main)" vectorEffect="non-scaling-stroke"></path>
    </svg>
  )
}

function Tag({ text }: { text: string }) {
  return (
    <div data-tag="wrapper" className="tag_wrap">
      <div className="tag_layout">
        <div data-tag="left-bracket" className="tag_text u-text-style-main">[</div>
        <div data-tag="text" className="tag_text u-text-style-small">{text}</div>
        <div data-tag="right-bracket" className="tag_text u-text-style-main">]</div>
      </div>
    </div>
  )
}

function Line() {
  return <div data-element-line="horizontal" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }} className="g_line"></div>
}

function HeroSection() {
  return (
    <section className="hero_wrap u-section">
      <div className="hero_contain u-container">
        <div className="hero_bg_wrap u-position-relative">
          <img
            src="/images/cinematic-red-camera.webp"
            loading="eager"
            decoding="async"
            alt=""
            className="u-cover"
          />
          <div className="hero_bg_texture">
            <img
              src={`${CDN}/6a0196f662a60379cd3fce15_texture.avif`}
              loading="lazy"
              alt=""
              sizes="(max-width: 1920px) 100vw, 1920px"
              srcSet={`${CDN}/6a0196f662a60379cd3fce15_texture-p-500.png 500w, ${CDN}/6a0196f662a60379cd3fce15_texture-p-800.png 800w, ${CDN}/6a0196f662a60379cd3fce15_texture-p-1080.png 1080w, ${CDN}/6a0196f662a60379cd3fce15_texture.avif 1440w`}
              className="u-cover"
            />
          </div>
        </div>
        <div className="hero_layout">
          <div className="hero_content_wrap">
            <h1 className="hero_content_heading u-text-style-display u-mix-blend-difference">
              About SKYP
            </h1>
          </div>
        </div>
      </div>
      <div className="hero_overlay">
        <img
          src={`${CDN}/6a326684e20ccff14d1f110b_615341e4ea439979f5325bf20556ac98_texture.avif`}
          loading="eager"
          sizes="(max-width: 2880px) 100vw, 2880px"
          srcSet={`${CDN}/6a326684e20ccff14d1f110b_615341e4ea439979f5325bf20556ac98_texture-p-500.avif 500w, ${CDN}/6a326684e20ccff14d1f110b_615341e4ea439979f5325bf20556ac98_texture-p-800.png 800w, ${CDN}/6a326684e20ccff14d1f110b_615341e4ea439979f5325bf20556ac98_texture-p-1080.avif 1080w, ${CDN}/6a326684e20ccff14d1f110b_615341e4ea439979f5325bf20556ac98_texture-p-1600.avif 1600w, ${CDN}/6a326684e20ccff14d1f110b_615341e4ea439979f5325bf20556ac98_texture.avif 2880w`}
          alt=""
          className="hero_overlay-img"
        />
      </div>
    </section>
  )
}

function StorySection() {
  return (
    <section className="about_wrap u-section">
      <div className="about_contain u-container">
        <div className="about_layout">
          <div className="about_top_wrap">
            <div className="about_top_header_wrap">
              <h2
                data-text-animation="true"
                className="about_top_header u-text-style-h3 u-text-trim-on u-text-wrap-default"
              >
                We make production feel like a story.
              </h2>
              <p
                data-text-animation="true"
                className="about_lead_sub u-color-faded u-text-wrap-default"
              >
                SKYP sits between high-end production and creator culture, bringing the polish of cinema and the energy of creators into every frame.
              </p>
            </div>
          </div>

          <div className="about_divider_wrap">
            <Line />
          </div>

          <div className="about_narrative_grid">
            <div className="about_narrative_col">
              <div
                data-number="40"
                className="c-paragraph w-variant-fdb8e663-01e0-aae6-13eb-e6dfca16b689 w-richtext u-rich-text u-color-faded u-line-height-6 u-letter-spacing-loose-2"
              >
                <p>
                  Our roots are in filmmaking. We see each production as a story waiting to be told. The idea is simple: you tell us what you want to create, and we bring the vision, craft, and creativity to make it real.
                </p>
              </div>
            </div>
            <div className="about_narrative_col">
              <div
                data-number="40"
                className="c-paragraph w-variant-fdb8e663-01e0-aae6-13eb-e6dfca16b689 w-richtext u-rich-text u-color-faded u-line-height-6 u-letter-spacing-loose-2"
              >
                <p>
                  With 8+ years across filmmaking, content creation, and creative work, we believe every brand journey has a story worth showing. Our team brings an artist’s eye and a shared vision to every project.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const FOUNDERS = [
  {
    index: '01',
    badge: 'Purab Vadera',
    role: 'Co-Founder',
    studio: 'SKYP Creative Studio',
    src: '/About%20images/optimized/founder-1.jpg',
    alt: 'SKYP Co-Founder portrait in monochrome studio lighting',
    objectPosition: '62% center',
    instagram: 'https://www.instagram.com/vadera_purab?evlk=OG91am5sMHdoZDVs&utm_source=qr',
    instagramHandle: 'vadera_purab',
  },
  {
    index: '02',
    badge: 'Tushar Sharma',
    role: 'Co-Founder',
    studio: 'SKYP Creative Studio',
    src: '/About%20images/optimized/founder-2.webp',
    alt: 'SKYP Co-Founder golden-hour outdoor portrait',
    objectPosition: 'center 22%',
    instagram: 'https://www.instagram.com/officialtush?fqnt=MTY0a3VkNnYwNmloMw==',
    instagramHandle: 'officialtush',
  },
  {
    index: '03',
    badge: 'Yug Jain',
    role: 'Co-Founder',
    studio: 'SKYP Creative Studio',
    src: '/About%20images/optimized/founder-3.jpg',
    alt: 'SKYP Co-Founder studio portrait',
    objectPosition: 'center 15%',
    instagram: 'https://www.instagram.com/yug_.j?avpt=MWM3bTd1b3o5ZzhuZA==',
    instagramHandle: 'yug_.j',
  },
]

function FoundersSection() {
  return (
    <section className="founders_wrap u-section">
      <div className="founders_contain u-container">
        <div className="founders_line_wrap">
          <Line />
        </div>

        <div className="founders_layout">
          <Tag text="A note from the founders" />
          <h2 className="founders_heading u-text-style-h3">
            Meet the Founders
          </h2>
          <p className="founders_note_text">
            SKYP began with one creative thought in a small office. That thought has grown into a place where we bring distinctive stories and ideas to life.
          </p>
        </div>

        <div className="founders_showcase_grid">
          {FOUNDERS.map((founder) => (
            <a
              key={founder.index}
              data-stroke="corner-hover"
              className="founders_card"
              href={founder.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${founder.instagramHandle} on Instagram`}
            >
              <div className="founders_card_frame">
                <div className="founders_card_media">
                  <img
                    src={founder.src}
                    alt={founder.alt}
                    loading="lazy"
                    style={{ objectPosition: founder.objectPosition }}
                    className="founders_card_img"
                  />
                  <div className="founders_card_vignette" />
                  <div className="founders_card_badge">
                    <span className="founders_card_badge_dot" />
                    <span>{founder.badge}</span>
                  </div>
                </div>
                <div className="founders_card_footer">
                  <div className="founders_card_title_group">
                    <span className="founders_card_index u-secondary-family">
                      {founder.index}
                    </span>
                    <span className="founders_card_role">
                      {founder.role}
                    </span>
                  </div>
                  <span className="founders_card_studio u-secondary-family">
                    Instagram ↗
                  </span>
                </div>
                <div className="founders_card_corners">
                  <Corners />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

const team = [
  {
    name: 'Sumit',
    role: 'Studio Team',
    src: '/employe/optimized/member-1.jpg',
  },
  {
    name: 'Kartik',
    role: 'Studio Team',
    src: '/employe/optimized/member-2.jpg',
  },
]

function ButtonMain({ label, variant, type, modalTrigger, disabled }: { label: string; variant?: string; type: 'button' | 'submit'; modalTrigger?: string; disabled?: boolean }) {
  const v = variant ? ' ' + variant : ''
  return (
    <div data-button={variant ? ' no-transition' : ' '} data-trigger="hover focus" data-hover-btn-40="true" data-modal-trigger={modalTrigger} className={'button_main_wrap' + v}>
      <div data-button-icon="left" className={'button_main_icon_wrap' + v}>
        <div className="button_main_icon"><ArrowIcon /></div>
      </div>
      <div className={'button_main_element' + v}>
        <div aria-hidden="true" className={'button_main_text' + v}>{label}</div>
      </div>
      <div className="clickable_wrap u-cover-absolute">
        <button type={type} disabled={disabled} aria-label={label} className="clickable_btn"></button>
      </div>
      <div data-button-icon="right" className={'button_main_icon_wrap' + v}>
        <div className="button_main_icon"><ArrowIcon /></div>
      </div>
    </div>
  )
}

function FormField({ label, name, placeholder, type = 'text', hiddenLabel }: { label: string; name: string; placeholder: string; type?: string; hiddenLabel?: boolean }) {
  return (
    <label data-trigger="focus" className="form_label_wrap">
      <span className={hiddenLabel ? 'form_main_label_text w-variant-7a7e1430-cb84-4e7e-fddc-4d66784e148c u-text-trim-on' : 'form_main_label_text u-text-trim-on'}>{label}</span>
      <input type={type} name={name} placeholder={placeholder} required inputMode="text" className="form_main_field" />
      <span data-input-form="error-msg" className="form_main_label_error">Error</span>
    </label>
  )
}

function TeamSection() {
  const [applied, setApplied] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [applyError, setApplyError] = useState<string | null>(null)

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    const form = e.currentTarget
    const formData = new FormData(form)
    const firstName = String(formData.get('First name') || formData.get('FirstName') || '').trim()
    const lastName = String(formData.get('Last name') || formData.get('LastName') || '').trim()
    const email = String(formData.get('Email') || formData.get('E-Mail') || '').trim()
    const expertise = String(formData.get('Expertise') || '').trim()
    const experience = String(formData.get('Years of Experience') || '').trim()

    setSubmitting(true)
    setApplyError(null)

    try {
      const res = await fetch('/api/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          type: 'application',
          firstName,
          lastName,
          email,
          expertise,
          experience,
        }),
      })
      const data = await res.json().catch(() => null)
      if (!data) {
        throw new Error('Mail service runs on the live Hostinger server (/api/contact.php).')
      }
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Unable to send application right now.')
      }
      form.reset()
      setApplied(true)
    } catch (err) {
      setApplyError(err instanceof Error ? err.message : 'Oops! Something went wrong while submitting the form.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="team_wrap u-section">
      <div className="u-embed-css w-embed"></div>
      <div className="team_contain u-container">
        <div className="team_layout">
          <div className="team_top_wrap">
            <Tag text="The Team" />
            <div data-number="58" className="c-paragraph w-variant-fdb8e663-01e0-aae6-13eb-e6dfca16b689 w-richtext u-rich-text u-weight-medium u-line-height-6 u-letter-spacing-loose-2 u-color-faded u-text-wrap-default">
              <p><em>A small crew that delivers everything in-house. From first call to final cut, you work with the same people. No agency layers, no handovers, no lost-in-translation moments.</em></p>
            </div>
          </div>
          <div className="team_list u-grid-autofill">
            <div className="u-display-contents w-dyn-list">
              <div role="list" className="u-display-contents w-dyn-items">
                {team.map((m) => (
                  <div key={m.name} data-stroke="corner-hover" role="listitem" className="team_item w-dyn-item">
                    <div className="team_visual_wrap">
                      <div data-stroke="visual" className="team_visual_img_wrap">
                        <img src={m.src} loading="lazy" alt={m.name} className="u-cover" />
                      </div>
                      <div className="team_visual_corners"><Corners /></div>
                    </div>
                    <div className="team_item_info">
                      <div className="team_item_text u-text-style-h6">{m.name}</div>
                      <div className="team_item_text u-text-style-medium u-color-faded">{m.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div data-stroke="corner-hover" className="team_item">
              <div className="team_visual_wrap">
                <div className="team_visual_img_wrap">
                  <img src={`${CDN}/6a031b147c62f536822a293e_Frame%2039719.avif`} loading="lazy" alt="Black question mark symbol centered on a white background." sizes="(max-width: 1920px) 100vw, 1920px" srcSet={`${CDN}/6a031b147c62f536822a293e_Frame%2039719-p-500.avif 500w, ${CDN}/6a031b147c62f536822a293e_Frame%2039719.avif 800w`} className="u-cover" />
                </div>
                <div data-stroke="corner" className="team_visual_corners"><Corners /></div>
              </div>
              <div className="team_item_info">
                <div data-modal-trigger="apply-modal">
                  <ButtonMain label="General Application" type="button" variant="w-variant-6eb05a7b-5c98-294e-8376-07f18bd800a8" modalTrigger="apply-modal" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <dialog data-modal-target="apply-modal" data-show-in-designer="false" className="modal_dialog">
        <div className="u-embed-css w-embed"></div>
        <div className="modal_inner">
          <div data-modal-close="" className="modal_backdrop"></div>
          <div className="modal_content">
            <button
              type="button"
              data-modal-close=""
              aria-label="Close application modal"
              className="modal_close_btn"
            >
              ×
            </button>
            <div data-modal-scroll="" className="modal_scroll">
              <div className="modal_slot">
                <div className="apply_modal">
                  <div className="apply_form_block w-form">
                    <form
                      id="wf-form-Apply-Form"
                      name="wf-form-Apply-Form"
                      data-name="Apply Form"
                      method="post"
                      className="apply_form_wrap"
                      onSubmit={onSubmit}
                      style={applied ? { display: 'none' } : undefined}
                    >
                      <div className="apply_form_col u-grid-autofill">
                        <FormField label="Name" name="First name" placeholder="First name" />
                        <FormField label="Name" name="Last name" placeholder="Last name" hiddenLabel />
                      </div>
                      <FormField label="E-Mail" name="Email" placeholder="Your email address" type="email" />
                      <FormField label="Expertise" name="Expertise" placeholder="Specialized knowledge" />
                      <FormField label="Years of Experience" name="Years of Experience" placeholder="Duration of professional career" />
                      <div className="w-form-formrecaptcha g-recaptcha g-recaptcha-error g-recaptcha-disabled g-recaptcha-invalid-key"></div>
                      <div className="apply_form_btn_wrap">
                        <ButtonMain label={submitting ? 'Submitting...' : 'Submit'} type="submit" disabled={submitting} />
                      </div>
                    </form>
                    <div className="w-form-done" style={applied ? { display: 'block', backgroundColor: 'transparent' } : undefined}>
                      <div>Thank you! Your submission has been received!</div>
                    </div>
                    <div className="w-form-fail" style={applyError ? { display: 'block', backgroundColor: 'transparent', color: '#ff4d4d' } : undefined}><div>{applyError || 'Oops! Something went wrong while submitting the form.'}</div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="u-embed-js w-embed w-script"></div>
      </dialog>
    </section>
  )
}

function SliderButton({ dir }: { dir: 'prev' | 'next' }) {
  const variantIcon = dir === 'prev'
  return (
    <div className="testimonial_nav">
      <div data-button=" " data-trigger="hover focus" data-testimonial-slider={`${dir}-btn`} className="button_arrow_wrap w-variant-bb0688d1-65b6-14b6-81e5-21e2cd39bbda">
        <div data-button-icon="left" className="button_arrow_element">
          <div aria-hidden="true" className="button_arrow_icon"><ArrowFull variant={variantIcon} /></div>
        </div>
        <div data-button-icon="right" className="button_arrow_element">
          <div aria-hidden="true" className="button_arrow_icon"><ArrowFull variant={variantIcon} /></div>
        </div>
        <div className="clickable_wrap u-cover-absolute">
          <button type="button" aria-label={dir === 'prev' ? 'Prev' : 'Next'} className="clickable_btn"></button>
        </div>
      </div>
    </div>
  )
}

const testimonials = [
  {
    quote:
      '"We came to Skyp with a product that\'s hard to explain: a dumbbell that\'s also décor. Within the first meeting they had seven clear ad ideas, and the shoot felt calm and well planned instead of rushed. What stood out was how they thought beyond one ad film. From a single villa shoot we got reels, stills, highlights and workout tutorials across all four colours. That was months of content from one production."',
    author: 'OVA — Sakshi and Swapnil, Founders',
  },
  {
    quote:
      '"Real estate content usually means drone shots and brochure lines. Skyp took a different route from day one. They found the one idea that sets Shubham One apart, 100 feet of open space between facing plots, and built the whole story around it. Communication was direct, scripts came fast, and every reel felt premium without losing clarity. We didn\'t just get good-looking videos. Buyers finally understood the project."',
    author: 'Anant Mantri — Shubham Group, Indore',
  },
  {
    quote:
      '"Showing fabric online has always been our biggest challenge, because people want to touch it. Skyp solved that with a sensory approach we hadn\'t seen before: close-ups, drapes, light moving across the weave. The team was quick, easy to work with and genuinely curious about our fabrics. On top of the reels, they helped us reach creators and models who suit our brand, which made the content work much harder for us."',
    author: 'Kashi The Fabric Store — Vishesh Pahuja, Owner',
  },
]

function TestimonialSection() {
  return (
    <section className="testimonial_wrap u-section">
      <div className="testimonial_contain u-container">
        <div className="testimonial_layout">
          <Tag text="OUR CLIENTS" />
          <div className="testimonial_content_wrap">
            <div className="testimonial_content_avatar">
              <div className="testimonial_nav_wrap">
                <SliderButton dir="prev" />
                <SliderButton dir="next" />
              </div>
              <div className="testi_avatar_slider w-dyn-list">
                <div role="list" className="testi_avatar_list w-dyn-items">
                  <div role="listitem" className="testi_avatar_item u-inner-border w-dyn-item">
                    <img src="/clienttestimonial/optimized/client-1.jpg" loading="lazy" alt="Sakshi and Swapnil — OVA" className="testi_avatar_img" />
                  </div>
                  <div role="listitem" className="testi_avatar_item u-inner-border w-dyn-item">
                    <img src="/clienttestimonial/optimized/client-2.jpg" loading="lazy" alt="Anant Mantri — Shubham Group, Indore" className="testi_avatar_img" />
                  </div>
                  <div role="listitem" className="testi_avatar_item u-inner-border w-dyn-item">
                    <img src="/clienttestimonial/optimized/client-3.jpg" loading="lazy" alt="Vishesh Pahuja — Kashi The Fabric Store" className="testi_avatar_img" />
                  </div>
                </div>
              </div>
            </div>
            <div className="testimonial_slider w-dyn-list">
              <div role="list" className="testimonial_slider_list w-dyn-items">
                {testimonials.map((t) => (
                  <div key={t.author} role="listitem" className="testimonial_item w-dyn-item">
                    <div data-number="60" className="c-paragraph w-variant-93e8af18-8413-e3ac-0442-72629401a3db w-richtext u-rich-text u-line-height-3 u-letter-spacing-tight-1">
                      <p>{t.quote}</p>
                    </div>
                    <Tag text={t.author} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <main className="page_main">
      <HeroSection />
      <StorySection />
      <FoundersSection />
      <TeamSection />
      <TestimonialSection />
    </main>
  )
}
