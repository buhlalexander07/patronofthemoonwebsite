import Layout from '../components/Layout.jsx'
import Text from '../components/Text.jsx'
import Photo from '../components/Photo.jsx'
import { SocialLinks, EmailLink, visibleSocials } from '../components/Links.jsx'
import { DRAFT_MODE, copy, contact } from '../content.js'
import { isFilled } from '../lib.js'

export default function Contact() {
  const img = contact?.image || {}

  return (
    <Layout page="contact">
      <div className="page">
        <header className="page-head">
          <p className="kicker">contact</p>
          <h1 className="page-title distress">Write to us</h1>
        </header>

        <div className="contact">
          <section className="contact__mail" aria-label="Email">
            <Text as="p" className="contact__label" value={copy.contactLabel} />
            <EmailLink className="contact__email" />

            {(isFilled(img.src) || DRAFT_MODE) && (
              <figure className="contact__photo">
                <Photo
                  src={img.src}
                  alt={isFilled(img.alt) ? img.alt : ''}
                  ratio={img.ratio || '3/2'}
                  label="[ADD CONTACT PHOTO]"
                />
              </figure>
            )}
          </section>

          {visibleSocials().length > 0 && (
            <section className="contact__social" aria-labelledby="social-title">
              <h2 id="social-title" className="kicker">elsewhere</h2>
              <SocialLinks variant="list" />
            </section>
          )}
        </div>
      </div>
    </Layout>
  )
}