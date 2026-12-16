import { getAllPosts as readGetAllPosts } from "../../lib/api";
import { fetchPartnerSitemaps } from "../../lib/partnerRssFeeds";
import { isRecomandarePost } from "../../lib/recomandarePosts";
import HeadMeta from "../components/elements/HeadMeta";
import HeaderOne from "../components/header/HeaderOne";
import GillionQuickLinks from "../components/gillion/GillionQuickLinks";
import GillionHeroGrid from "../components/gillion/GillionHeroGrid";
import GillionTopBar from "../components/gillion/GillionTopBar";
import GillionSpotlight from "../components/gillion/GillionSpotlight";
import GillionTabbedSection from "../components/gillion/GillionTabbedSection";
import GillionCardRow from "../components/gillion/GillionCardRow";
import GillionNewestGrid from "../components/gillion/GillionNewestGrid";
import GillionImportedFeeds, {
	BINE_DE_STIUT_HOME_LIMIT,
} from "../components/gillion/GillionImportedFeeds";
import GillionSiteFooter from "../components/gillion/GillionSiteFooter";
import {
	buildHomepageSections,
	comparePostsByDateDesc,
	sortRssItemsByDateDesc,
} from "../utils/homepagePosts";
import publication from "../data/publication";

// Keep recurring daily filler out of the homepage without removing article URLs.
const hasDailyDate = (title) => /\b\d{1,2}\s+(?:ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)\s+20\d{2}\b/i.test(title || "");
const isDailyEventsTitle = (title) => hasDailyDate(title) && /(?:^evenimente(?:le)?\b|^activități (?:și evenimente|culturale)\b|^agenda culturală|^calendarul cultural\b|^cele mai importante evenimente\b|^celebrările culturale din\b|^o zi plină de evenimente\b|^zile pline de cultură|^cultur[ăa] (?:în|din)\b|^.+(?:se îmbracă în cultură|o zi plină de cultură)(?=\s|:|$)|:\s*evenimente(?:le)?\b)/i.test(title || "");
const isDailyRecapTitle = (title) => hasDailyDate(title) && /^(?:știri din județul\b|incidente (?:și )?(?:evenimente|majore|notabile)\b)/i.test(title || "");
const isHomepageNews = (post) => {
  const slug = String(post?.slug || "").toLowerCase();
  if (/horoscop/i.test(post?.title || "")) return false;
  if (isDailyEventsTitle(post?.title) || isDailyRecapTitle(post?.title)) return false;
  if (["Horoscop", "Ce s-a întâmplat ieri", "Evenimentele zilei"].includes(post?.cate) || ["horoscop", "ce-s-a-intamplat-ieri", "evenimentele-zilei"].includes(post?.categorySlug)) return false;
  return !/^(?:horoscop(?:ul)?|astrele-azi-horoscop(?:ul)?|ce-spun-astrele-azi-horoscop(?:ul)?|ce-s-a-intamplat-ieri|rezumatul-evenimentelor-din|cele-mai-importante-evenimente-culturale-din|evenimentele-(?:zilei|din|de-pe|relevante|semnificative|notabile|culturale)|evenimente-culturale-de-marca|agenda-culturala|cultura-in-.+-evenimentele-cheie|evenimente-si-(?:noutati-locale|informatii-utile)|activitati-si-evenimente-din)(?:-|$)/.test(slug);
};
const getAllPosts = async (...args) => (await readGetAllPosts(...args)).filter(isHomepageNews);

const HomeOne = ({
	topBarPosts,
	heroPosts,
	spotlightPosts,
	tabbedPosts,
	cardRowPosts,
	latestPosts,
	reviewPosts,
	sidebarPosts,
	recentPosts,
	footerCategories,
	sitemaps,
}) => {
	const partnerPosts = sortRssItemsByDateDesc(
		Object.entries(sitemaps || {})
			.filter(([key]) => key !== "pc")
			.flatMap(([, items]) => items || [])
	).slice(0, BINE_DE_STIUT_HOME_LIMIT);

	return (
		<>
			<HeadMeta
				fullPageTitle={publication.seo.title}
				metaDesc={publication.seo.description}
				ogTitle={publication.seo.openGraph.title}
				ogDescription={publication.seo.openGraph.description}
				twitterTitle={publication.seo.twitter.title}
				twitterDescription={publication.seo.twitter.description}
			/>
			<HeaderOne />
			<GillionQuickLinks />
			<GillionHeroGrid posts={heroPosts} />
			<GillionTopBar posts={topBarPosts} />
			<GillionSpotlight posts={spotlightPosts} />
			<GillionTabbedSection posts={tabbedPosts} reviewPosts={reviewPosts} />
			<GillionCardRow posts={cardRowPosts} title="Evenimente și cultură" />
			<GillionImportedFeeds
				nationalPosts={sortRssItemsByDateDesc(sitemaps?.pc ?? [])}
				partnerPosts={partnerPosts}
				autoPosts={sortRssItemsByDateDesc(sitemaps?.cm ?? []).slice(0, 6)}
			/>
			<GillionNewestGrid posts={latestPosts} sidebarPosts={sidebarPosts} />
			<section aria-label="Cele mai utile pagini" style={{ background: "#f4f4f4", padding: "4rem max(1.5rem, calc((100% - 1200px) / 2))" }}>
				<h2 style={{ fontSize: "2rem", borderBottom: "4px solid #ef304a", paddingBottom: "1rem", marginBottom: "1rem" }}>Cele mai utile pagini</h2>
				<p style={{ color: "#666", marginBottom: "2rem" }}>Horoscop, știrile de ieri și evenimentele de astăzi.</p>
				<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "1.25rem" }}>
					{[
						{ href: "/categorie/horoscop", title: "Horoscop", desc: "Previziuni și recomandări pentru fiecare zodie." },
						{ href: "/categorie/ce-s-a-intamplat-ieri", title: "Ce s-a întâmplat ieri", desc: "Rezumatul știrilor din ziua precedentă." },
						{ href: "/categorie/evenimentele-zilei", title: "Evenimentele zilei", desc: "Agenda și evenimentele de astăzi." },
					].map((item) => (
						<a key={item.href} href={item.href} style={{ minHeight: "180px", padding: "1.5rem", borderRadius: "3px", background: "linear-gradient(180deg, #1d3859, #030914)", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "flex-end", textDecoration: "none" }}>
							<strong style={{ fontSize: "1.5rem", lineHeight: 1.2, marginBottom: "0.5rem" }}>{item.title}</strong>
							<span>{item.desc}</span>
						</a>
					))}
				</div>
			</section>
			<GillionSiteFooter recentPosts={recentPosts} footerCategories={footerCategories} />
		</>
	);
};

export default HomeOne;



export async function getStaticProps({ res }) {
	if (res) {
		res.setHeader(
			"Cache-Control",
			"public, s-maxage=300, stale-while-revalidate=86400",
		);
		res.setHeader(
			"CDN-Cache-Control",
			"public, s-maxage=300, stale-while-revalidate=86400",
		);
	}


	const posts = (await getAllPosts([
		'postFormat',
		'trending',
		'story',
		'slug',
		'title',
		'excerpt',
		'featureImg',
		'thumb',
		'cate',
		'cate_bg',
		'cate_img',
		'author_name',
		'date',
		'post_views',
		'post_share',
		'featureImgSrc',
		'isPromo',
		'tags',
		'isAd',
	]))
		.filter((post) => !isRecomandarePost(post))
		.sort(comparePostsByDateDesc);

	const allPosts = posts;

	const sitemaps = await fetchPartnerSitemaps();
const partnerFeedLimit = BINE_DE_STIUT_HOME_LIMIT;
	const takeLatestRss = (result) =>
		sortRssItemsByDateDesc(result?.value?.items || []).slice(0, partnerFeedLimit);

	// sitemaps from fetchPartnerSitemaps()

	return {
		props: {
			...buildHomepageSections(allPosts),
			sitemaps,
		},
	};
};
