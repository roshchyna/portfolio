import { primarySkills } from "../../data/portfolio";

const AboutSection = () => {
	return (
		<section
			aria-labelledby="about-heading"
			className="section-block pt-4 lg:pt-0"
			id="about"
		>
			<h2 className="mobile-section-title" id="about-heading">
				About
			</h2>
			<div className="space-y-5 text-[0.97rem] leading-7 text-slate-400">
				<p>
					I’m a software engineer with{" "}
					<strong className="font-semibold text-slate-200">
						six years of experience
					</strong>{" "}
					building enterprise applications in cybersecurity and insurance.
				</p>
				<p>
					I’ve led framework migrations, designed reusable component systems,
					and consolidated complex business workflows into shared APIs. My
					strongest expertise is in{" "}
					<strong className="font-semibold text-slate-200">
						React and TypeScript
					</strong>
					, with hands-on experience developing Node.js and GraphQL services.
				</p>
				<p>
					I’m currently pursuing an M.S. in Software Engineering with a
					specialization in{" "}
					<strong className="font-semibold text-slate-200">
						AI Engineering
					</strong>{" "}
					at Western Governors University.
				</p>
			</div>
			<ul
				aria-label="Primary technologies"
				className="mt-8 flex flex-wrap gap-2"
			>
				{primarySkills.map((skill) => (
					<li className="skill-pill" key={skill}>
						{skill}
					</li>
				))}
			</ul>
		</section>
	);
};

export default AboutSection;
