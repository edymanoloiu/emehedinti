import Link from "next/link";
import MenuData from "../../data/menu/HeaderMenu.json";

const GillionQuickLinks = () => (
	<section className="gillion-quick-links" aria-labelledby="quick-links-title">
		<div className="gillion-quick-links__inner">
			<div className="gillion-quick-links__heading">
				<p className="gillion-section-kicker">Explorează site-ul</p>
				<h2 id="quick-links-title">Accesează rapid secțiunile importante</h2>
				<p>Găsește rapid informațiile, articolele și resursele de care ai nevoie.</p>
			</div>
			<nav aria-label="Secțiuni utile ale site-ului">
				<ul className="gillion-quick-links__list">
					{MenuData.map((item) => (
						<li key={item.path}><Link href={item.path}>{item.label}</Link></li>
					))}
				</ul>
			</nav>
		</div>
	</section>
);

export default GillionQuickLinks;
