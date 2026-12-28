import ArrowUpRightIcon from "../icons/ArrowUpRightIcon";

const courses = [
	["Azure Administration Essential Training", "LinkedIn Learning", 2026],
	["Introduction to Python Programming", "Western Governors University", 2026],
	["Building with the Claude API", "Anthropic", 2026],
	["CSS for JavaScript Developers", "Josh W. Comeau", 2025],
	["Meta Front-End Developer", "Coursera", 2023],
	["Information Systems", "University of Minnesota", 2023],
	["Docker - The full course on Docker", "Udemy", 2023],
] as const;

const EducationSection = () => {
	return (
		<section
			aria-labelledby="education-heading"
			className="section-block"
			id="education"
		>
			<h2 className="mobile-section-title" id="education-heading">
				Education
			</h2>
			<div className="space-y-8">
				<div>
					<p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
						Expected March 2027
					</p>
					<h3 className="mt-2 font-semibold text-slate-100">
						M.S. Software Engineering - AI Engineering
					</h3>
					<p className="mt-1 text-sm text-slate-400">
						Western Governors University
					</p>
				</div>
				<div>
					<p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
						2013 · WES evaluated
					</p>
					<h3 className="mt-2 font-semibold text-slate-100">
						Master’s degree in Public Administration
					</h3>
					<p className="mt-1 text-sm text-slate-400">
						Kharkiv Regional Institute of Public Administration, Ukraine
					</p>
				</div>
				<div>
					<p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
						2010 · WES evaluated
					</p>
					<h3 className="mt-2 font-semibold text-slate-100">
						Master’s degree in Law
					</h3>
					<p className="mt-1 text-sm text-slate-400">
						Yaroslav the Wise National Law University, Ukraine
					</p>
				</div>
				<div className="rounded-2xl border border-slate-800 bg-slate-900/35 p-5">
					<p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">
						Selected Certifications &amp; Coursework
					</p>
					<ul className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
						{courses.map(([title, provider, year]) => (
							<li key={title}>
								<span className="block font-medium text-slate-200">
									{title}
								</span>
								{provider} · {year}
							</li>
						))}
					</ul>
					<a
						className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:underline"
						href="https://www.linkedin.com/in/mykhailo-roshchyna/details/certifications/"
						rel="noreferrer"
						target="_blank"
					>
						View all certifications on LinkedIn <ArrowUpRightIcon />
					</a>
				</div>
			</div>
		</section>
	);
};

export default EducationSection;
