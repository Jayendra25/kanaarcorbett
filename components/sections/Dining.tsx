import { Plate } from "@/components/media/Plate";
import { IMAGES } from "@/lib/images";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";

const diningNotes = [
  {
    name: "Authentic Kumaoni Specialities",
    note: "Bhatt ki Churkani \u00b7 Gahat ki Dal \u00b7 Pithoragarh Rice",
  },
  {
    name: "Fresh Mountain Ingredients",
    note: "Village-grown produce \u00b7 Local herbs \u00b7 Traditional spices",
  },
  {
    name: "Served with Pahadi Hospitality",
    note: "Where every meal carries the warmth of the mountains.",
  },
];

export function Dining() {
  return (
    <section className="section dining" id="dining">
      <div className="shell">
        <div className="dining__grid">
          <div className="dining__media">
            <div className="dining__main" data-reveal="clip">
              <Plate
                scene="dining"
                caption="Gahat ki Dal — Earthy Kumaoni Horse Gram"
                image={IMAGES.gahatKiDal}
                imagePosition="50% 40%"
                sizes="(max-width: 900px) 100vw, 45vw"
              />
            </div>
            <div className="dining__sub" data-reveal="fade" data-reveal-delay="0.3">
              <Plate
                scene="dining"
                image={IMAGES.kumaoniRice}
                imagePosition="50% 35%"
                sizes="(max-width: 900px) 60vw, 24vw"
              />
            </div>
            <div className="dining__ingredient" data-reveal data-reveal-delay="0.2">
              <span>From the Heart of Kumaon</span>
              <p>Bhatt ki Churkani&nbsp;&middot; Gahat ki Dal&nbsp;&middot; Pithoragarh Rice&nbsp;&middot; Pahadi Raita</p>
            </div>
          </div>

          <div className="dining__copy">
            <div className="section-label">
              <span>03</span>
              <span>Dining</span>
            </div>

            {/* Floating label */}
            <p className="dining__floating-label" data-reveal>
              Authentic Pahadi Kitchen
            </p>

            <h2 className="h2" data-reveal-lines>
              <span className="line-mask">
                <span>Pahad ka Swad,</span>
              </span>
              <span className="line-mask">
                <span>
                  Dil se <em>Parosa.</em>
                </span>
              </span>
            </h2>

            <p className="lead dining__lead" data-reveal>
              From the earthy richness of Gahat ki Dal to the delicate aroma of
              Pithoragarh Rice, every dish is a tribute to the mountains we
              proudly call home. Crafted with locally sourced ingredients,
              age-old Kumaoni recipes, and the warmth of true Pahadi
              hospitality, every meal offers an unforgettable taste of
              Uttarakhand.
            </p>

            <ul className="dining__list" data-stagger>
              {diningNotes.map((item, index) => (
                <li key={item.name} data-stagger-item>
                  <span className="num">0{index + 1}</span>
                  <span className="name">{item.name}</span>
                  <span className="note">{item.note}</span>
                </li>
              ))}
            </ul>

            <div className="dining__hours" data-reveal>
              <span>
                <strong>Breakfast</strong>
                &nbsp;&middot;&nbsp;Lunch&nbsp;&middot;&nbsp;Dinner&nbsp;&middot;&nbsp;Authentic Kumaoni Thali
              </span>
              <span>Private dining on request</span>
            </div>

            <div className="dining__actions" data-reveal data-reveal-delay="0.1">
              <a className="btn btn--primary" href="#contact">
                Dining enquiry
                <ArrowRight />
              </a>
              <a className="link-arrow" href="#gallery">
                A look inside
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
