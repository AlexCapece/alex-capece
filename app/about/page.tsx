import { Metadata } from "next";
import styles from "./About.module.css";

export const metadata: Metadata = {
  title: "About/Contact - Alex Capece",
};

export default function AboutPage() {
  return (
    <section className={styles.about}>
      <div className={styles.grid}>
        <h1 className={styles.name}>
          Alex
          <br />
          Capece
        </h1>

        <div className={styles.bio}>
          <p>
            Alex Capece is a Washington, D.C.-based photographer and Captain with the D.C. Fire and EMS Department.
			His background puts him inside emergency services, public events, and the daily life of the American
			capital in ways most photographers cannot replicate.
          </p>
          <p>
			His personal work appeared in <em>The Washington Post Magazine</em>, <em>OnTap Magazine</em>, as well as{" "}
			<a
			href="https://countyfiretactics.com/wp-content/uploads/2022/05/UFF-Issue-6.pdf#page=41"
			target="_blank" rel="noopener noreferrer">firefighting-related publications</a>
			. As the youngest Captain promoted within D.C. Fire,{" "}
			<a
			href="https://shorturl.at/ZbUCR"
			target="_blank" rel="noopener noreferrer">he has been featured in The Washington Post</a> for his
			role in a landmark rollout within the Department.
          </p>
          <p>
            Alex holds Master’s Degree in Homeland Security Studies from the Naval Postgraduate School, as well as
			a Bachelor’s Degree in Emergency Medicine from the University of Pittsburgh.
          </p>
		  <p>
			A prolific writer and photographer in both the personal and professional fields, Alex is available for
			editorial and documentary assignments in the Washington metro area and beyond. His skillset includes
			proficiency in the entire Adobe Creative Suite (especially Lightroom, Express, Photoshop, and InDesign) as
			well as Canva, Affinity, and canvix.io.
		  </p>
        </div>

        <div className={styles.contact}>
          <p className={styles.contactLabel}>Contact</p>
          <a
            href="mailto:alex.capece@gmail.com"
            className={styles.contactEmail}
			rel="noopener noreferrer"
          >
            alex.capece@gmail.com
          </a>
          <a
            href="tel:+12025060264"
            className={styles.contactEmail}
			rel="noopener noreferrer"
          >
            +1 202-506-0264
          </a>
        </div>

        <hr className={styles.divider} />
        <p className={styles.footnote}>
          For assignment inquiries, licensing, or general correspondence
        </p>
      </div>
    </section>
  );
}
