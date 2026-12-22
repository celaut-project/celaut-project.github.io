/*
 * Tafsiri ya Kiswahili. Muundo ni sawa na en.js / es.js / zh.js /
 * hi.js / ru.js / fr.js / pt.js — ufunguo wowote usiopo hapa
 * unarudi kiotomatiki kwenye Kiingereza, hivyo ukurasa hauachwi
 * tupu kamwe.
 *
 * Kanuni za tafsiri
 * -----------
 * • Msamiati maalum wa muundo wa Celaut (BOX, API, NET, node/nodo,
 *   microVM, DePIN, Ergo n.k.) unabaki bila kutafsiriwa — hii ni
 *   istilahi ya mradi wenyewe, si maneno ya kutafsiriwa.
 * • HTML iliyopachikwa katika maandishi asili (<strong>, <em>)
 *   imebaki kama ilivyo.
 */

export default {
	glossary: {
		toggleOn: 'Eleza maneno ya kiufundi',
		toggleOff: 'Ficha maelezo ya maneno',
		toggleLabel: 'Maelezo',
		close: 'Funga',
		explain: '“{term}” inamaanisha nini?',
		hintTitle: 'Baadhi ya maneno yamepigwa mstari.',
		hintBody: 'Gusa neno lolote lililopigwa mstari ili uone maelezo kwa lugha rahisi. Unaweza kuvizima wakati wowote kwa kitufe kwenye kona.',
		hintDismiss: 'Nimeelewa',
		terms: [
			{
				// peer-to-peer
				match: ['peer-to-peer', 'peer to peer', 'P2P'],
				title: 'Peer-to-peer',
				body: 'Kompyuta mbili zinazoshughulikiana moja kwa moja, kama watu wawili walio kwenye simu — badala ya zote mbili kutuma kila kitu kupitia kampuni katikati, kama barua pepe au soko. Kila kompyuta ni “peer”: sawa, hakuna anayeamuru.',
				more: 'Inahusu hapa kwa sababu kampuni katikati ndiyo kawaida inayoweka bei, kuchukua sehemu, na inaweza kukutoa. Ikitoweka, hakuna wa kuomba ruhusa.'
			},
			{
				// node
				match: ['node', 'nodes', 'nodo', 'nodi'],
				title: 'Node',
				body: 'Kompyuta moja inayoshiriki katika mtandao. Laptop yako, desktop ya ziada, seva kwenye rack — ikitekeleza programu na kuanza kuzungumza na mashine nyingine, ni node.',
				more: 'Katika Celaut node ni mojawapo ya sehemu mbili tu zinazosogea. Inatoa maunzi na kuamua nini kinaendeshwa wapi.'
			},
			{
				// service
				match: ['Huduma', 'service', 'services'],
				title: 'Huduma (service)',
				body: 'Kipande cha programu kinachojitosheleza, kinachofanya kazi moja, na kinachoweza kukabidhiwa mashine yoyote kiendeshe — karibu zaidi na kifaa kimoja kuliko programu nzima unayosakinisha.',
				more: 'Huduma za Celaut zimefungwa: mashine inayoendesha moja haiangalii ndani, na huduma hajui mashine ipi ilipotua.'
			},
			{
				// compute
				match: ['uchakataji', 'rasilimali za uchakataji'],
				title: 'Compute',
				body: 'Kazi ambayo kompyuta hufanya kweli — muda wa processor, kumbukumbu, hifadhi — ikichukuliwa kama kitu kinachopimika kinachoweza kununuliwa na kuuzwa, kama umeme.',
				more: 'Mtu anahitaji hesabu ifanyike na hana mashine huru; wewe una mashine isiyofanya kazi. “Compute” ndicho kinachobadilisha mikono.'
			},
			{
				// depin
				match: ['DePIN'],
				title: 'DePIN',
				body: 'Kifupi cha “decentralized physical infrastructure network”. Watu wa kawaida hutoa maunzi wanayomiliki tayari — kompyuta, diski, antena — na wanalipwa kwa hiyo, badala ya kampuni moja kujenga kituo cha data na kukikodisha.',
				more: 'Kundi la teksi dhidi ya mji ambapo yeyote mwenye gari anaweza kuendesha. Huduma ileile, bila mmiliki wa kundi.'
			},
			{
				// microvm
				match: ['microVM', 'microVMs', 'micro-VM'],
				title: 'microVM',
				body: 'Kompyuta ndogo, ya haraka, kamili, inayofananishwa ndani ya yako halisi. Cho chote kinachoendeshwa humo kinatenda kama kina mashine yake, na hakiwezi kuona faili zako, mtandao wako, wala kitu kingine cho chote kwenye maunzi halisi.',
				more: 'Ndiyo inayotumiwa na watoa huduma wakubwa wa wingu kuendesha msimbo wa wageni kwenye maunzi yaliyogawanywa kwa usalama. Kazi ikimalizika, mashine yote iliyofananishwa inaharibiwa.'
			},
			{
				// container
				match: ['Container', 'containers'],
				title: 'Container',
				body: 'Programu iliyofungwa pamoja na kila kitu inachohitaji ili kuendeshwa — faili zake, mipangilio, tegemezi — ili itende sawa kwenye mashine yoyote inayofungua kifurushi. Kama kontena la meli: bandari haijali kilicho ndani, tu kwamba sanduku ni la kawaida.'
			},
			{
				// kernel
				match: ['kernel'],
				title: 'Kernel',
				body: 'Moyo wa mfumo wa uendeshaji — sehemu inayogawa kumbukumbu, kuzungumza na maunzi, na kuamua programu ipi inapata processor baadaye. Kila kitu kingine kwenye mashine hupitia hapo.',
				more: 'Kwa nini inatajwa: kazi mbili zikishiriki kernel moja, kasoro humo inazifikia zote. Kumpa kila moja kernel yake kunaondoa njia hiyo ya pamoja.'
			},
			{
				// isolation
				match: ['Utengaji', 'zimetengwa', 'yaliyotengwa'],
				title: 'Isolation (kutengwa)',
				body: 'Kuweka programu inayoendeshwa ndani ya mpaka ambao haiwezi kuvuka — inaona tu kilichopewa, si mashine inayoizunguka wala cho chote kingine kinachoendeshwa hapo.'
			},
			{
				// sealed
				match: ['Imefungwa'],
				title: 'Imefungwa',
				body: 'Imefungwa pande zote mbili: programu haioni mashine inayokaa, na mashine haiwezi kuangalia ndani ya programu.',
				more: 'Katika Celaut huo ndio mkataba kati ya node na huduma: kila moja ni fiche kwa nyingine.'
			},
			{
				// deterministic
				match: ['Uhakika', 'kurudiwa'],
				title: 'Deterministic',
				body: 'Ingizo lile lile, tokeo lile lile, kila mara — kama kichocheo kinachotoa keki sawa katika jiko lolote, si kile kinachotegemea mpishi. Mashine, siku, wala mahali havibadilishi tokeo.',
				more: 'Ndivyo kinachofanya tokeo liweze kukaguliwa na mtu mwingine, na kinachofanya maoni yaliyoandikwa mwaka mmoja uliopita bado yastahili kusomwa.'
			},
			{
				// decentralized
				match: ['decentralized', 'decentralised', ' decentralisation', 'bila kituo'],
				title: 'Decentralized',
				body: 'Hakuna makao makuu. Hakuna kampuni, seva, au mtu mmoja ambaye mfumo unategemea, kwa hiyo hakuna kinachoweza kuzimwa, kununuliwa, au kuamriwa kufungwa.',
				more: 'Jaribio la vitendo: mshiriki yeyote akitoweka usiku mmoja, je iliyobaki bado ingefanya kazi? Ikiwa ndiyo, ni decentralized.'
			},
			{
				// protocol
				match: ['protocol', 'protocols', 'itifaki'],
				title: 'Protocol',
				body: 'Kanuni zilizokubaliwa ambazo kompyuta mbili hufuata ili kuelewana — lugha ya pamoja, pamoja na adabu ya nani anazungumza lini. Pande zote mbili lazima zitumie ile ile, la sivyo hakuna kinachopita.',
				more: 'Mitandao mingi hulazimisha kila mtu kwenye protocol moja, kwa hiyo wote wanapaswa kuboresha pamoja. Madai ya Celaut ni kwamba si lazima: kila jozi inakubaliana juu ya kile wanachoshiriki.'
			},
			{
				// specification
				match: ['vipimo'],
				title: 'Specification',
				body: 'Maelezo kamili yaliyoandikwa, sahihi vya kutosha kwamba yeyote anaweza kujenga au kuendesha kitu kutoka kwa maelezo pekee — michoro ya mbunifu, si picha ya nyumba iliyokamilika.',
				more: 'Huduma ya Celaut inafafanuliwa kabisa na specification yake: faili, mipangilio, jinsi inavyoanza. Hakuna kilichoachwa mashine mwenyeji ijaze.'
			},
			{
				// filesystem
				match: ['filesystem', 'file system', 'mfumo wa faili'],
				title: 'Filesystem',
				body: 'Seti kamili ya faili na folda ambazo programu inaweza kuona, na jinsi zilivyopangwa. Kuzifafanua kunamaanisha kuziorodhesha zote, si “cho chote kilichoko kwenye kompyuta hiyo”.'
			},
			{
				// content-addressed
				match: ['hashi yake ndiyo jina lake', 'maudhui yake'],
				title: 'Content-addressed',
				body: 'Kuitaja kitu kwa alama ya vidole inayokokotolewa kutoka kwa yaliyomo, badala ya kupa lebo. Badilisha baiti moja na alama inabadilika kabisa, kwa hiyo faili iliyobadilishwa au kuchezewa haiwezi kuhifadhi jina lile lile.',
				more: 'Unaweza kuomba programu kamili kwa jina na kuthibitisha umepata hasa hiyo, bila kumwamini aliyekuletea.'
			},
			{
				// reputation
				match: ['Sifa', 'reputation'],
				title: 'Sifa (reputation)',
				body: 'Kumbukumbu ya umma ya jinsi mshiriki alivyotenda awali — je alitoa alicholipiwa, au la. Kama alama za wauzaji, isipokuwa hakuna kampuni inayomiliki alama na hakuna anayeweza kuzihariri kimya kimya.',
				more: 'Ndivyo kinachosimama mahali pa uaminifu kati ya wageni: si ahadi, bali rekodi inayogharimu kuiharibu.'
			},
			{
				// blockchain
				match: ['blockchain', 'blockchains'],
				title: 'Blockchain',
				body: 'Kitabu cha kumbukumbu kilichoshirikiwa ambacho kompyuta maelfu zinahifadhi nakala zake kwa pamoja. Kuongeza ingizo kunahitaji wengine wakubali ni halali, na ingizo za zamani haziwezi kuandikwa upya — kwa hiyo hakuna mshiriki mmoja anayedhibiti historia.',
				more: 'Hapa kwa kazi mbili nyembamba: kurekodi sifa, na kutatua malipo kati ya watu ambao hawajawahi kukutana. Si zaidi.'
			},
			{
				// ergo
				match: ['Ergo', 'ERG'],
				title: 'Ergo',
				body: `Mojawapo ya blockchain ambazo Celaut inatumia sasa kurekodi sifa na kuhamisha malipo. ERG ni kitengo chake cha fedha, pamoja na tokeni asilia kama SigUSD na GluonGold.`,
				more: `Ni chaguo, si msingi: Celaut haina sarafu yake, na leo pia inakamilisha malipo kwenye Bitcoin — safu ya malipo inabadilishwa kimakusudi. <a href="https://ergo-basics.github.io/" target="_blank" rel="noopener noreferrer">Zaidi kuhusu Ergo →</a>`
			},
			{
				// bitcoin
				match: ['Bitcoin', 'BTC'],
				title: 'Bitcoin',
				body: `Blockchain nyingine ambayo Celaut inaweza kukamilisha malipo juu yake leo, pamoja na Ergo. Sifa njema bado inabaki kwenye Ergo; Bitcoin inahamisha malipo yenyewe tu.`
			},
			{
				// dependency
				match: ['utegemezi'],
				title: 'Dependency',
				body: 'Kipande kingine cha programu ambacho hiki kinahitaji ili kufanya kazi — kama kichocheo kinavyotegemea viungo unavyopaswa kuvipata kando. Kuzitatua kunamaanisha kupata na kutoa kila moja kabla cho chote kiweze kuendeshwa.'
			},
			{
				// box
				match: ['BOX'],
				title: 'BOX',
				body: 'Maelezo kamili yaliyoandikwa ya mazingira programu inayohitaji ili kuendeshwa — aina ya processor, kila faili, mipangilio, mahali paanza. Si pointer ya kifurushi kilichohifadhiwa pengine: mazingira yenyewe, yaliyoorodheshwa.',
				more: 'Moja ya sehemu tatu za huduma ya Celaut, pamoja na API na NET. Faili zimeorodheshwa si kupakuliwa, kwa hiyo hakuna rejesta ya picha inayoweza kutoweka chini yake.'
			},
			{
				// net
				match: ['NET'],
				title: 'NET',
				body: 'Kikomo kilichotangazwa cha kile programu inayoendeshwa inaruhusiwa kuzungumza nacho kwenye mtandao — huduma zipi za nje, kama zipo, na si zaidi.',
				more: 'Sehemu ya tatu ya huduma ya Celaut. Huduma isiyotaja mitandao haiwezi kufikia ulimwengu wa nje, jambo ambalo pia hufanya tokeo liweze kukaguliwa.'
			},
			{
				// ledger
				match: ['kitabu cha hesabu', 'kitabu'],
				title: 'Kitabu cha hesabu (ledger)',
				body: 'Kitabu ambamo hesabu huwekwa: nani alimlipa nani, nani anadaiwa nini, ingizo baada ya ingizo kwa mfuatano wa jinsi mambo yalivyotokea. Neno hili ni la zamani kuliko kompyuta — hesabu za duka pia ni kitabu cha hesabu.',
				more: 'Hapa ni kile cha pamoja na cha wazi, cha aina ambayo blockchain huitunza. Rekodi za sifa njema huandikwa humo na malipo hukamilishwa humo; muundo wenyewe hausemi kipi, na Ergo ndicho kinachotumika leo, si msingi.'
			},
			{
				// parent-service
				match: ['huduma mzazi', 'mzazi'],
				title: 'Huduma mzazi',
				body: 'Huduma iliyoomba huduma nyingine. Huduma inayoendeshwa inaweza kuiomba nodi yake huduma zaidi; anayeomba ndiye mzazi: hubainisha rasilimali anazohitaji kila mmoja na huwapa bajeti ya kutumia.',
				more: 'Mzazi pia ndiye kikomo: mtoto anafikia tu mitandao ambayo mzazi alikuwa nayo — hakuna kitu ambacho huduma inaanzisha kinachofika mbali kuliko yenyewe.'
			},
			{
				// child-service
				match: ['huduma za watoto', 'watoto', 'mtoto'],
				title: 'Huduma mtoto',
				body: 'Huduma ambayo huduma nyingine iliiomba. Inayoiendesha ni nodi, si aliyeiomba: hubainisha rasilimali inazohitaji, na inapoishia kuendeshwa si uamuzi wa mzazi wake wala si shughuli yake.',
				more: 'Ndivyo kazi kubwa inavyojengwa hapa — huduma zikiomba huduma, badala ya mpango mkuu unaoamua kipi kinaendeshwa wapi.'
			}
		]
	},
	common: {
		scroll: 'Sogeza chini',
		toTop: '↑ Juu',
		backToTop: 'Rudi juu',
		gains: 'Faida',
		costs: 'Gharama',
		visit: 'Tembelea →',
		readMore: 'Soma zaidi →',
		viewOnGitHub: 'Ona kwenye GitHub →',
		languageLabel: 'Lugha',
		switchLanguage: 'Badilisha lugha',
		toc: {
			nav: 'Uongozaji wa sehemu',
			title: 'Kwenye ukurasa huu',
			open: 'Fungua menyu ya sehemu',
			close: 'Funga menyu ya sehemu'
		},
		// Labels for the hero carousel’s manual controls. Generic
		// rather than hero-specific, so a second rotating group can
		// reuse them without a second set of strings to translate.
		carousel: {
			nav: 'Vidokezo',
			prev: 'Kidokezo kilichotangulia',
			next: 'Kidokezo kinachofuata',
			goTo: 'Onyesha kidokezo cha {n}'
		}
	},
	theme: {
		toLight: 'Badilisha kwenda mandhari nyepesi',
		toDark: 'Badilisha kwenda mandhari nyeusi',
		toggle: 'Badilisha mandhari'
	},
	topbar: {
		nav: 'Sehemu za Celaut',
		links: {
			depin: {
				label: 'Kodisha PC yako',
				short: 'Kodisha'
			},
			developers: {
				label: 'Wasanidi programu',
				short: 'Wasanidi'
			},
			users: {
				label: 'Watumiaji',
				short: 'Watumiaji'
			},
			paradigm: {
				label: 'Mfumo msingi',
				short: 'Mfumo'
			},
			blog: { label: 'Blogu', short: 'Blogu' }
		}
	},
	home: {
		hero: {
			tagline: 'Muundo wa mtandao usio na kituo kikuu (peer-to-peer) kwa ubunifu na usambazaji wa programu',
			primary: 'Anza kuitumia',
			secondary: 'Jifunze zaidi',
			facts: [
				'Iliyoongozwa na otomatiki za seli — tabia thabiti ya kimataifa inatokana na kanuni rahisi za kienyeji.',
				'Ina uhakika kwa muundo wake: pembejeo zinazofanana daima huzalisha matokeo yanayofanana na yanayothibitishika.',
				'Hakuna orodha kuu ya usajili. Huduma zinasambazwa moja kwa moja kati ya nodi huru.',
				'Kila huduma inatambulishwa kwa maudhui yake — hashi yake ndiyo jina lake, hivyo hakuna kitu kinachoweza kubadilishwa kimya kimya.',
				'Nodi huendesha kila huduma ikiwa imefungwa ndani ya mazingira yake madogo yaliyotengwa.',
				'Sifa njema inaishi kwenye msururu wa data (blockchain): imani inapatikana na kuthibitika, kamwe haitolewi na mlinzi wa lango.',
				'Kanuni tatu, kwenye kila ngazi: ugatuaji, urahisi, na uhakika.'
			]
		},
		atoms: {
			eyebrow: 'Vipengele viwili vya msingi',
			note: 'Atomu mbili. Maelezo, utekelezaji, malipo na sifa njema ni jinsi vinavyoingiliana.',
			items: [
				{
					title: 'Nodi',
					body: '<strong>Kompyuta au kifaa</strong> kinachozungumza na nodi wenzake na kusimamia utekelezaji wa huduma. Hutoa maunzi, huamua kama kazi iendeshwe hapa au ipelekwe kwingine, na hakihitaji kamwe kuelewa programu inafanya nini.'
				},
				{
					title: 'Huduma',
					body: '<strong>Kifurushi cha programu chenye matokeo yanayotabirika</strong> kilichojengwa kufanya kazi moja. Kimefungwa mbali na nodi inayokiendesha: nodi haichungulii ndani ya programu, na programu haijui imefikia mashine gani.'
				}
			]
		},
		index: {
			sections: {
				foundations: 'Asili',
				atoms: 'Nodi na huduma',
				nodes: 'Mtandao',
				services: 'Huduma',
				'service-spec': 'Vipimo vya huduma',
				execution: 'Utekelezaji',
				determinism: 'Uhakika',
				coordination: 'Uratibu',
				'core-principles': 'Kanuni msingi',
				'what-is-not': 'Ambacho si',
				implementations: 'Utekelezaji halisi',
				applications: 'Matumizi',
				'user-roles': 'Wewe ni yupi?'
			}
		},
		scenes: {
			foundations: {
				label: 'Chanzo chake',
				beats: [
					{
						h: 'Kila kitu kinaanzia kwa sheria chache tu.',
						p: 'Katika miaka ya 1940, mwanahisabati <strong>John von Neumann</strong> pamoja na <strong>Stanislaw Ulam</strong> walianzisha dhana ya otomatiki za seli: mifano iliyoonyesha jinsi tabia changamano zinavyoweza kutokana na sheria rahisi.'
					},
					{
						h: 'Hapa hakuna anayeongoza chochote.',
						p: 'Mnamo 1970, <strong>“Mchezo wa Uhai” wa John Horton Conway</strong> ulikuwa mfano wa kawaida: gridi ambapo kila seli inaangalia tu majirani zake, na bado mfumo mzima unazalisha muundo tata unaobadilika.'
					},
					{
						h: 'Hii ndiyo falsafa nzima ya ubunifu.',
						p: 'Mawazo haya yanaonyesha jinsi mifumo isiyo na kituo kikuu inavyoweza <strong>kufikia utata bila udhibiti wa kati</strong> — hii ndiyo falsafa inayoongoza Celaut. Sheria rahisi kwenye ngazi ya nodi na huduma, na juu yake mfumo unaobadilika kulingana na hali.',
						note: 'Ugatuaji · Urahisi · Uhakika'
					}
				]
			},
			nodes: {
				label: 'Mtandao huu',
				beats: [
					{
						h: 'Kuwa na nodi si tofauti yenyewe.',
						p: 'Mitandao mingi isiyo na kituo kikuu ina nodi, na mingi bado inategemea kitu kimoja chenye nguvu: <strong>itifaki ambayo kila mtu lazima aiendeshe</strong>. Sheria zinabaki katikati, hata kama mashine zenyewe hazipo katikati.'
					},
					{
						h: 'Celaut haina itifaki ya kukubaliana kabla.',
						p: 'Nodi hazihitaji kukubaliana mapema kuhusu itifaki ya mawasiliano — zinapowasiliana <strong>zinatangaza violesura vinavyoviunga mkono na njia za malipo zinazokubali</strong>. Nodi mbili zinazungumza tu kuhusu kile wanachofanana; pale ambapo hakuna ufananifu, hazizungumzi tu.'
					},
					{
						h: 'Kwa hivyo unabadilisha nodi yako, si mtandao mzima.',
						p: 'Sera mpya ya bei, njia nyingine ya malipo, muundo wa vipimo ambao bado hakuna anayeuchambua — unao<strong>tekeleza kwenye nodi yako mwenyewe</strong> na unafanya kazi na yeyote anayeuunga mkono tayari. Hakuna anayepiga kura, hakuna kinachohitaji kuhamishwa, na <strong>hakuna hard fork ya kuvumilia</strong>.',
						note: 'Hakuna itifaki ya pamoja. Hakuna toleo la pamoja. Hakuna ruhusa inayohitajika.'
					}
				]
			},
			services: {
				label: 'Kinachoendeshwa juu yake',
				beats: [
					{
						h: 'Huduma ni chombo kilichofungwa.',
						p: 'Huduma katika Celaut ni <strong>vyombo vya programu vyenye uhakika</strong> vilivyoundwa kutekeleza kazi maalum. Hakuna chochote ngumu zaidi ya hilo.'
					},
					{
						h: 'Ikifuata kanuni ya sanduku jeusi.',
						p: 'Zinafanya kazi <strong>bila kutegemea nodi zinazoziendesha</strong>, zikizingatia tu kazi yake. Nodi haihitaji kuelewa huduma, na huduma haihitaji kujua chochote kuhusu nodi.'
					},
					{
						h: 'Zilizotengwa, kila wakati.',
						p: 'Kila ombi linaendeshwa kama <strong>mchakato uliotengwa</strong> — ndani ya <strong>mashine pepe</strong> yake yenyewe, yenye kernel yake na mpaka unaosimamiwa na maunzi — jambo linaloficha mazingira ya utekelezaji na kudumisha kizuizi cha usalama bila kuguswa.',
						note: 'Kinachoingia, kinachotoka. Huo ndio muundo mzima wa kiunganishi.'
					}
				]
			},
			'service-spec': {
				label: 'Jinsi huduma inavyobainishwa',
				explore: 'Chunguza {what}',
				exploreClose: 'Rudi kwenye huduma nzima',
				beats: [
					{
						h: '<strong>BOX</strong> — mazingira.',
						p: 'Muundo wa maunzi, mfumo wa faili, vigezo vya mazingira, sehemu ya kuanzia, mipangilio, na rasilimali. Inabainisha moja kwa moja muundo mzima wa faili badala ya kutegemea picha au ghala za nje, na hii ndiyo inayofanya utekelezaji kuwa wa kurudiwa kwenye nodi yoyote.'
					},
					{
						h: '<strong>API</strong> — kiunganishi.',
						p: 'Jinsi ya kuwasiliana na huduma, mifumo ya malipo inayokubali, na gharama zinazohusiana. Hii inaruhusu huduma kutumika bila mdhibiti yeyote wa kati kujadili itifaki kwa niaba yao.'
					},
					{
						h: '<strong>NET</strong> — wigo wa mtandao.',
						p: 'Kwa default, huduma <strong>imetengwa</strong>: inaweza kuzungumza tu na mzazi wake, watoto wake, na nodi inayoiendesha. Ikihitaji dunia ya nje, <strong>mitandao itakayofikia inatajwa ndani ya vipimo vyake vyenyewe</strong> — nodi inavipa kwa sababu inataka kuendesha huduma ipasavyo, na wewe unapata uhakikisho kwamba haiwezi kamwe kufikia mahali pengine.'
					},
					{
						h: 'Vipengele vitatu. Huduma moja inayoweza kubebeka.',
						p: 'Kwa pamoja vinaunda <strong>huduma zinazoweza kubebeka na kurudiwa</strong> ambazo zinasambazwa kwa uthabiti katika mtandao mzima huku zikidumisha usalama na uhakika.',
						note: 'Hakuna utegemezi wa wahusika wengine. Hakuna kilichoachwa bila kuelezwa.'
					}
				]
			},
			execution: {
				label: 'Nani anaamua nini',
				beats: [
					{
						h: 'Huduma inaomba watoto wake.',
						p: 'Huduma inaweza, kupitia nodi yake, kuomba utekelezaji wa <strong>huduma za watoto</strong>. Inabainisha <strong>rasilimali anazohitaji kila mmoja</strong> na kuwapatia bajeti ya kutumia. Si mashine, si eneo — rasilimali tu.'
					},
					{
						h: 'Nodi inaamua watakapoendeshwa.',
						p: 'Inalinganisha <strong>gharama ya kuendesha kielelezo kwa ndani na gharama inayotolewa na kila mwenzake</strong> na kuchagua ile inayoiona bora zaidi. Mtoto mmoja anabaki hapa; mwingine anaishia kwa mwenzake.'
					},
					{
						h: 'Mzazi haiji kujua kamwe.',
						p: 'Haijui kama mtoto ameishia kwenye mashine hii au mahali pengine, na haihitaji kujua. Kinachofuatiliwa tu ni <strong>kinachotumiwa na watoto wake na kwa kasi gani wanakitumia</strong>, ili iweze kulinganisha hilo.'
					},
					{
						h: 'Mgawanyo huo ndio siri nzima.',
						p: 'Waendeshaji wa nodi wanashughulikia upande wa kimwili: maunzi, uwezo, bei, mahali. Wasanidi wa huduma <strong>wanabainisha rasilimali wanazohitaji na hakuna kuhusu miundombinu</strong>. Hakuna anayehitaji kufanya kazi ya mwenzake — na hicho ndicho kinachoweka pande zote mbili rahisi.',
						note: 'Mambo mawili tofauti. Mstari safi kati yao.'
					}
				]
			},
			determinism: {
				label: 'Kwa nini inashikilia',
				beats: [
					{
						h: 'Pembejeo ile ile. Matokeo yale yale.',
						p: 'Huduma zinabainishwa kikamilifu ili kulenga <strong>matokeo yanayorudiwa</strong> katika muda na kati ya nodi. Zikipewa pembejeo zile zile, maelezo yale yale yanapaswa kuzalisha matokeo yale yale, bila kujali yanaendeshwa wapi au lini.'
					},
					{
						h: 'Si hakikisho katika kila hali.',
						p: 'Huduma inayofikia mtandao haiwezi kurudiwa kwa ukamilifu — mtandao hujibu tofauti. Lakini <strong>maelezo hubeba mengi zaidi kuliko ufafanuzi wa Docker</strong>: usanifu, mfumo mzima wa faili, entrypoint, na usanidi. Kwa hivyo hii iko karibu zaidi na kuendesha programu ya kawaida kuliko kuvuta image na kutumaini.'
					},
					{
						h: 'Jambo linalofanya imani kupimika.',
						p: 'Kwa kuwa programu haiwezi kubadilika, <strong>uthibitisho wa sifa njema uliorekodiwa muda mrefu uliopita bado unasema kitu cha kweli leo</strong> — ilimradi huduma haiwasiliani na mtandao wowote, ambayo ndiyo hali yake ya kawaida.'
					},
					{
						h: 'Na inasafiri popote.',
						p: 'Kwa kuwa hakuna sehemu ya mazingira iliyoachwa kwa mwenyeji, vipimo vile vile vinazalisha tabia ile ile kwenye <strong>kompyuta ndogo, seva ya akiba, au nodi ambayo hujawahi kusikia habari zake</strong>. Mahali inapoendeshwa hakuwi tena sehemu ya jibu.',
						note: 'Imebainishwa kikamilifu, hivyo hakuna kilichoachwa kwa mashine kuamua.'
					}
				]
			},
			coordination: {
				label: 'Jinsi wageni wanavyoshirikiana',
				more: 'Mfumo wa uaminifu kwa kina →',
				beats: [
					{
						h: 'Sifa njema inakuja kwanza.',
						p: '<strong>Uaminifu haudhaniwi kamwe kati ya pande.</strong> Nodi haziamini nodi nyingine; wewe huamini moja kwa moja huduma wala nodi inayoiendesha; na nodi si lazima iiamini huduma inayoitekeleza. Upande mmoja unaosimama ni ule wa kinyume: huduma inaweza kuiamini nodi yake, kwa sababu aliyeamua kuiendesha ndiye aliyechagua nodi hiyo. Hivyo hakuna kinachoanza kwa mkono wa salamu; kinaanza kwa uchunguzi: sifa njema ni <strong>rekodi kwenye ledgers</strong>, ni maoni badala ya hukumu, zinazopimwa na kila mhusika kwa vyanzo anavyoviamini tayari.'
					},
					{
						h: 'Kisha unalipia ahadi ya rasilimali.',
						p: 'Ni pale tu rekodi inapothibitika ndipo kitu kinaposogea. Anayeomba analipa <strong>kabla</strong>, na anachonunua ni ahadi: <strong>kiasi fulani cha uchakataji, kwa muda fulani</strong>. Mifumo ya malipo inabaki <strong>nje ya muundo msingi</strong>, hivyo hakuna kitabu maalum cha hesabu kilichowekwa ndani yake.'
					},
					{
						h: 'Dhamana ya nodi ni sifa yake njema.',
						p: 'Hakuna kinachoilazimisha kutimiza ahadi hiyo. Kinachoishikilia ni kwamba <strong>matokeo yanaandikwa tena kwenye kitabu cha hesabu</strong> — na nodi ambayo rekodi yake inasema ilipokea malipo na kutolipa kikamilifu inakoma kuchaguliwa. Kila upande una maslahi ya kudumu kwamba mgeni ajaye atapenda anachosoma.',
						note: 'Kagua · lipa · tekeleza · rekodi. Kisha tena.'
					}
				]
			},
			'core-principles': {
				label: 'Kanuni inazozishika',
				beats: [
					{
						h: 'Hakuna kati ya hayo kilichokuwa orodha ya vipengele.',
						p: 'Mtandao usio na itifaki ya kukubaliana, huduma zilizofungwa mbali na mashine zinazoziendesha, mitandao inayotangazwa mapema, malipo kabla ya utekelezaji — kila kimoja ni <strong>tokeo</strong>. Ahadi tatu zinazizaa, nazo zinategemeana.'
					},
					{
						h: 'Ugatuzi.',
						p: 'Hakuna <strong>kitovu kimoja cha udhibiti wala cha hitilafu</strong>. Nodi huwasiliana na kuratibu kwa kubadilika, bila mtu katikati wa kumwomba ruhusa — ndiyo sababu tangu mwanzo hakukuwa na itifaki ya kukubaliana.'
					},
					{
						h: 'Urahisi.',
						p: '<strong>Kanuni chache kabisa</strong> zinazopunguza utata, ili kila kipengele kibaki kidogo cha kutosha kueleweka na kutunzwa peke yake. Huduma ni chombo, kiolesura na upeo wa mtandao — basi.'
					},
					{
						h: 'Uhakika wa matokeo.',
						p: 'Huduma hufafanuliwa kikamilifu vya kutosha ili <strong>kurudia matokeo yake</strong> kwa muda na kwenye mashine tofauti. Ingizo lile lile, tokeo lile lile, popote na wakati wowote zinapoendeshwa — ndiyo maana sifa iliyorekodiwa mwaka mmoja uliopita bado inafaa kusomwa leo.',
						note: 'Ondoa yoyote kati ya tatu, na mbili zilizobaki hazibaki na thamani kubwa.'
					}
				]
			}
		},
		roles: {
			eyebrow: 'Chagua njia yako',
			heading: 'Wewe ni yupi?',
			intro: 'Kama watumiaji, tunaweza kuwa na aina tatu za majukumu katika mfumo huu ikolojia. Kila moja ina njia yake ya kuingia.',
			items: [
				{
					eyebrow: 'Jukumu 01',
					title: 'Waendeshaji wa nodi',
					lede: 'Kwa namna inayofanana na wachimbaji (miners) katika mifumo ya blockchain, waendeshaji wa nodi wanatoa rasilimali za uchakataji kwa mtandao. Wanaendesha huduma zinazoombwa na watumiaji kwa kubadilishana na malipo, bila kuhitaji kuelewa kazi maalum ya huduma hizo.',
					points: [
						'Wanatoa rasilimali za maunzi',
						'Wanaendesha huduma kwa ombi',
						'Wanapokea malipo kwa rasilimali'
					],
					primary: 'Kodisha PC yako',
					secondary: 'Endesha nodi'
				},
				{
					eyebrow: 'Jukumu 02',
					title: 'Wasanidi wa huduma',
					lede: 'Wasanidi wanaunda huduma zinazoweza kuendeshwa kwenye nodi yoyote inayolingana kwenye mtandao. Wanazingatia kujenga uwezo bila kujali maelezo ya miundombinu ya msingi.',
					points: [
						'Wanabuni vipimo vya huduma',
						'Wanajenga programu zenye uhakika',
						'Wanasambaza huduma kwa nodi'
					],
					primary: 'Unda kwenye Celaut',
					secondary: 'Chunguza Celaut Registry'
				},
				{
					eyebrow: 'Jukumu 03',
					title: 'Watumiaji wa huduma',
					lede: 'Watumiaji wa mwisho wanaendesha huduma kwenye nodi, wakilipia rasilimali za uchakataji zilizotumika.',
					points: [
						'Wanaomba utekelezaji wa huduma',
						'Wanalipia rasilimali za uchakataji',
						'Wanatumia matokeo ya huduma'
					],
					primary: 'Tumia mtandao',
					secondary: 'Chunguza Celaut Registry'
				}
			]
		},
		principles: {
			items: [
				{
					title: 'Ugatuaji'
				},
				{
					title: 'Urahisi'
				},
				{
					title: 'Uhakika'
				}
			]
		},
		whatIsNot: {
			eyebrow: 'Makosa ya kawaida ya kuelewa',
			heading: 'Celaut si nini',
			intro: 'Muundo huu unafanana sana na vitu kadhaa vinavyojulikana hivyo kuchanganyikiwa navyo. Inafaa kuwa sahihi kuhusu tofauti hizo.',
			items: [
				{
					title: 'Si mtandao mmoja tu',
					body: 'Celaut inaeleza <strong>muundo unaobadilika</strong>, si mtandao mmoja uliowekwa mapema. Mitandao mikubwa inaweza kabisa kuibuka, lakini mfumo unaunga mkono mifumo mingi ya kutopitia kituo kikuu badala ya kuamuru mmoja tu.'
				},
				{
					title: 'Si mkusanyiko kamili wa itifaki',
					body: 'Inatoa <strong>kanuni msingi</strong> za kujenga mikusanyiko ya usambazaji wa uchakataji, si mkusanyiko kamili uliowekwa. Utekelezaji wa sasa unategemea vipengele kama gRPC na Ergo, na hivyo ni chaguzi zinazoweza kubadilishwa.'
				},
				{
					title: 'Si mradi wa blockchain',
					body: 'Celaut <strong>haina sarafu yake ya kidijitali</strong> wala DAO. Inajumuisha teknolojia za blockchain pale zinapofaa — kurekodi sifa njema, kulipia kati ya wageni — bila kuchukua mfumo mpana zaidi unaozizunguka.'
				}
			]
		},
		implementations: {
			eyebrow: 'Programu',
			heading: "Vipande viwili, majukumu mawili",
			intro: "Nodo hutoa mashine. Superapp inaweka Celaut mkononi mwako. Usanifu ni vipimo vilivyo wazi: mtu yeyote anaweza kuandika nodi yake au mteja wake.",
			items: [
				{
					name: 'Nodo',
					stage: "Alfa",
					role: "Nodi · huendesha huduma",
					body: "Hugeuza kompyuta yako kuwa sehemu ya mtandao. Ni utekelezaji wa marejeleo, ulioandikwa kwa Python3 na Rust.",
					features: [
						"Huendesha huduma ndani ya microVM, hapa au kwa kuzikabidhi kwa nodi nyingine",
						"Huweka bei kwa kila rasilimali: CPU, kumbukumbu, diski na trafiki",
						"Hulipwa na hulipa kwa <a href=\"https://ergo-basics.github.io/\" target=\"_blank\" rel=\"noopener noreferrer\">Ergo</a> au Bitcoin",
						"Huchagua wa kufanya naye kazi kulingana na bei na sifa"
					],
					platforms: "Linux · Windows 11",
					cta: "Sakinisha Nodo"
				},
				{
					name: 'Superapp',
					stage: "Alfa",
					role: "Mteja · hutumia huduma",
					body: "Tumia huduma za Celaut bila wapatanishi. Huunganishwa na nodi kama mteja na kuzilipa kutoka pochi yake mwenyewe.",
					features: [
						"Piga gumzo na huduma na uzitumie faili",
						"Fanya maamuzi ya haraka kwa kutelezesha kadi",
						"Huchagua nodi kulingana na bei na sifa",
						"Pochi za Ergo na Bitcoin zimejengwa ndani",
						"Muunganisho wa hiari kupitia Tor"
					],
					platforms: "Android · Linux · macOS · iOS (IPA isiyo na sahihi)",
					cta: "Pakua"
				}
			],
			link: "Superapp hutafuta nodi, huilipa na kufungua huduma. Nodo huiendesha, au huikabidhi kwa nodi nyingine.",
			note: 'Hakuna kitu hapa kinachoshika nafasi ya kitu kinachofanya kazi mahali pengine. Kinachofanya kazi, kinafanya kazi; kisichofanya, kinasema hivyo.'
		},
		applications: {
			eyebrow: 'Ambako tayari inatumika',
			heading: 'Athari halisi na matumizi',
			intro: 'Muundo huu si jaribio la mawazo. Unatumika kwa umbali mbili tofauti — kama safu yenyewe, na kama msingi chini ya kitu chenye sababu yake ya kuwepo.',
			layerHeading: 'Muundo, ukiwashwa',
			layerTag: 'Safu yenyewe',
			layerIntro: 'Hakuna kati ya hivi ni programu iliyojengwa juu ya Celaut. Hivi <strong>ndivyo</strong> Celaut ilivyo, mara nodi zinapoanza kufanya kazi kweli.',
			layer: [
				{
					name: 'DePIN',
					body: 'Yeyote anaweza kuendesha nodi ya Celaut na kuwa sehemu ya mtandao uliogatuliwa wa miundombinu halisi. Kila nodi hutafuta wenzake, huendesha na kuratibu huduma, na kusimamia utegemezi wake — ikigeuza kompyuta za kawaida kuwa uwezo wa kukokotoa unaoshirikiwa na unaostahimili udhibiti. Huu ni mtandao wenyewe, si bidhaa juu yake.'
				},
				{
					name: 'Celaut Registry',
					body: 'Daftari lililo kwenye chaini kabisa, bila seva, ambapo mashujaa ni matatizo yenyewe. Badala ya kuwinda huduma, mawakala hutafuta lengo na kugundua huduma zinazolikidhi, zikiwa na vipimo halisi na madaraja yanayotegemea sifa. Ndiyo njia ambayo safu ya sifa ya dhana hii inafikiwa kivitendo — juu ya Ergo, na hatari halisi ya kibinafsi: hakuna anayejaza taka bila kuhatarisha sifa yake.'
				}
			],
			builtOnHeading: 'Kilichojengwa juu yake',
			builtOnTag: 'Mradi huru',
			builtOnIntro: 'Hatua moja zaidi nje: bidhaa yenye lengo lake na watumiaji wake, ambayo kwa bahati imeundwa kwa huduma za Celaut. Ingebaki na maana hata ikijengwa upya juu ya kitu kingine — na hicho ndicho kinachoifanya kuwa ushahidi.',
			builtOn: {
				name: 'Game of Prompts',
				body: [
					'Jukwaa la ushindani ambapo wabunifu wanaunda <strong>huduma-mchezo</strong> zinazotathmini roboti zinazocheza ndani yake, na wachezaji wanaandika <strong>huduma-mtatuzi</strong> zinazojaribu kuongeza alama zao.',
					'Huduma hizi zinafuata mfumo msingi wa Celaut, na mfumo mzima unatumia blockchain ya Ergo kurekodi matokeo na kuhamisha zawadi.'
				]
			},
			ergoDocs: 'Nyaraka za Ergo',
			formalPaper: 'Karatasi rasmi'
		}
	},
	depin: {
		meta: {
			title: 'Kodisha PC yako — Celaut DePIN',
			description: 'Uza rasilimali za kompyuta yako pale usipozitumia. Safu ya DePIN ya Celaut haina kituo kikuu kabisa, inakuruhusu kuweka bei ya uchakataji ukizingatia gharama zako za umeme, na kutenga kila mzigo wa kazi ndani ya microVM.'
		},
		topbarTitle: 'Kodisha PC yako',
		index: {
			sections: {
				rent: 'Wazo',
				p2p: 'Nodi kwa nodi',
				electricity: 'Bili yako ya umeme',
				isolation: 'Utengaji',
				payoff: 'Unachopata',
				responsibilities: 'Nodi hufanya nini',
				steps: 'Kutoka usakinishaji hadi mapato',
				roles: 'Upande wa pili',
				cta: 'Anza'
			}
		},
		hero: {
			eyebrow: 'Celaut DePIN',
			title: 'Kodisha PC yako.',
			tagline: 'Uza rasilimali za kompyuta yako pale usipozitumia.',
			lede: 'Mashine yako inatumia sehemu kubwa ya siku bila kazi. Celaut inageuza uwezo huo usiotumika kuwa kitu ambacho watu wanalipia — moja kwa moja, kwa masharti yako, huku kila mzigo wa kazi ukiwa umefungwa mbali na mfumo wako.',
			actions: [
				'Anza kukodisha PC yako',
				'Ona jinsi inavyofanya kazi'
			],
			stats: [
				{
					value: '100%',
					label: 'bila kituo kikuu kabisa — hakuna kampuni katikati'
				},
				{
					value: 'Wewe',
					label: 'unaweka bei, ukizingatia bili yako ya umeme'
				},
				{
					value: 'microVM',
					label: 'utenganishaji kwa kila mzigo wa kazi unaohifadhi'
				}
			]
		},
		scenes: {
			rent: {
				label: 'Wazo',
				beats: [
					{
						h: 'PC yako ipo bila kazi sasa hivi.',
						p: 'Mashine nyingi za binafsi zinakaa bila kutumika sehemu kubwa ya kila siku. Hilo ni maunzi halisi — cores, kumbukumbu, diski — bila kufanya lolote kabisa.'
					},
					{
						h: 'Uza kile ambacho hukitumii.',
						p: 'Celaut inagawa mashine yako kuwa <strong>uwezo unaoweza kukodisha</strong>. Wewe unaamua kiasi kinachokwenda kwenye mtandao na kiasi kinachobaki kwako — sehemu iliyobaki ya mashine inaendelea kufanya kazi kama ilivyokuwa daima.'
					},
					{
						h: 'Lipwa kwa kazi inayofanya.',
						p: `Wenzake wanaohitaji uchakataji wanaipata nodi yako, wanajadiliana bei moja kwa moja nayo, na kulipa kwa kila utekelezaji. <strong>Malipo yanakamilishwa kwenye <a href="https://ergo-basics.github.io/" target="_blank" rel="noopener noreferrer">Ergo</a> — kwa ERG au tokeni zake — au kwenye Bitcoin</strong> mara kazi inapokamilika.`,
						note: 'Hakuna kituo cha data. Hakuna mtu wa katikati. Hakuna kusubiri malipo ya kila mwezi.'
					}
				]
			},
			p2p: {
				label: 'Faida 01',
				beats: [
					{
						h: 'Bila kituo kikuu kabisa.',
						p: 'Kila jukwaa lingine la “kodisha maunzi yako” linaweka kampuni katikati. Inashikilia soko, inachukua sehemu yake, inaweka sheria, na inaweza kukuondoa kwenye mtandao wake wakati wowote inapotaka.'
					},
					{
						h: 'Hapa, hakuna mtu katikati.',
						p: 'Celaut haina <strong>msingi wala kampuni</strong> yoyote iliyoketi kati ya pande mbili. Nodi yako na mwenzake anayehitaji uchakataji wanazungumza <strong>moja kwa moja</strong> — ugunduzi, majadiliano, utekelezaji, ukamilishaji wa malipo.'
					},
					{
						h: 'Jambo linalomaanisha hakuna anayeweza kukukata.',
						p: 'Hakuna akaunti ya kusimamishwa, hakuna masharti yanayobadilika bila wewe kujua, hakuna ada inayokua kimya kimya. Mwingiliano huu ni <strong>usio na kituo kikuu kabisa</strong>, hivyo kitu pekee kila upande unategemea ni upande mwingine.',
						note: 'Hakuna kitu cha kujiandikisha. Hakuna kitakachokutoa nje.'
					}
				]
			},
			electricity: {
				label: 'Faida 02',
				beats: [
					{
						h: 'Uchakataji si wa bure kutoa.',
						p: 'Kuendesha mashine yako kunagharimu umeme, na gharama hiyo si thabiti — inabadilika kila siku na kutegemea unapoishi.'
					},
					{
						h: 'Iweke katika bei.',
						p: 'Celaut inakuruhusu <strong>kuweka gharama za umeme kwa hiari</strong> kwenye bei unayoweka kwa uchakataji wako. Nodi yako inaweka bei ya kazi ikizingatia bili yako ya umeme, ili kukodisha uwezo kusikuletee hasara kimya kimya.'
					},
					{
						h: 'Na amua unapokuwa tayari.',
						p: '<strong>Upatikanaji na muda wa uendeshaji navyo unaviamua wewe.</strong> Kodisha mashine usiku tu, wakati umeme ni nafuu zaidi, weka kikomo cha muda wa juu wa kazi moja, au uwe nje ya mtandao kabisa — mtandao utaelekeza tu mahali pengine.',
						note: 'Bei zako. Masaa yako. Faida yako.'
					}
				]
			},
			isolation: {
				label: 'Faida 03',
				beats: [
					{
						h: 'Msimbo wa nani unaendeshwa kwenye PC yangu?',
						p: 'Hicho ndicho swali la kwanza ambalo mtu yeyote mwenye busara ataliuliza. Kukodisha mashine yako hakuwezi kumaanisha kuwapa wageni funguo zake.'
					},
					{
						h: 'Utenganishaji kamili wa utekelezaji.',
						p: 'Kila mzigo wa kazi unaendeshwa ukiwa umefungwa ndani ya <strong>microVM</strong> yake — mashine pepe halisi yenye kernel yake mwenyewe na mpaka unaowekwa na maunzi, si chombo chenye kernel inayoshirikiwa. Haiwezi kuona faili zako, mtandao wako, wala mzigo mwingine wowote wa kazi kwenye mashine.'
					},
					{
						h: 'Teknolojia ile ile inayoendesha mawingu makubwa.',
						p: 'microVM ndizo <strong>watoa huduma wakubwa wa mawingu</strong> wanazotumia kuendesha msimbo usioaminika wa mamilioni ya wageni kwenye maunzi yanayoshirikiwa. Celaut inaleta mfano huo huo wa utenganishaji kwenye meza yako — uhakikisho huo si ahadi, ni muundo wenyewe.',
						note: 'Kazi inapokamilika, VM inaharibiwa. Hakuna kinachobaki.'
					}
				]
			}
		},
		payoff: {
			heading: 'Unachopata kikweli',
			items: [
				{
					title: 'Maunzi yasiyotumika, yakifanya kazi',
					body: 'Mashine ya michezo ikiwa imelala saa 9 usiku, kituo cha kazi kisichotumika wikendi, sanduku la akiba kabatini. Ikiwa linaweza kuendesha nodo, linaweza kupata pesa.'
				},
				{
					title: 'Wewe unaweka masharti',
					body: 'Bei kwa kila kipimo cha uchakataji, ni masaa gani upo tayari, ni kiasi gani cha mashine uko tayari kutoa. Vyote hivyo ni vyako kubadilisha.'
				},
				{
					title: 'Unalipwa kabla',
					body: `Nodi inalipwa mapema kwa ajili ya ahadi ya rasilimali — kwenye <a href="https://ergo-basics.github.io/" target="_blank" rel="noopener noreferrer">Ergo</a> (ERG na tokeni zake) au kwenye Bitcoin, hakuna ankara, hakuna ratiba ya malipo ya jukwaa, hakuna kiwango cha chini. Sifa njema ndiyo dhamana kwamba itatimiza.`
				},
				{
					title: 'Hakuna cha kuamini',
					body: 'Huduma zinatambulishwa kwa maudhui: anayeomba anapata programu halisi aliyoiomba, na wewe unaiendesha bila kuhitaji kuikagua au kuwa mdhamini wake.'
				},
				{
					title: 'Faili zako zinabaki zako',
					body: 'Kila mzigo wa kazi unaishi kwenye microVM yake mwenyewe yenye kernel yake mwenyewe. Haioni kamwe diski yako, mtandao wako, wala kitu kingine chochote kwenye mashine.'
				},
				{
					title: 'Ondoka wakati wowote unapotaka',
					body: 'Simamisha nodi na mtandao unapata njia inayozunguka wewe. Hakuna mkataba, hakuna kufungwa, na hakuna wa kumuomba ruhusa.'
				}
			]
		},
		responsibilities: {
			heading: 'Nodi iliyo kwenye mashine yako hufanya nini hasa',
			intro: 'Nodi ni <strong>kompyuta au kifaa</strong> kinachowasiliana na wenzake na kusimamia utekelezaji wa huduma. Dhana hii huipa kazi nne, na haiwekei mratibu yeyote juu yake.',
			items: [
				{
					title: 'Utekelezaji wa huduma',
					body: 'Inajadiliana na wenzake kuhusu gharama za utekelezaji na kuamua kama kuendesha huduma kwa ndani au kuikabidhi, ili rasilimali ziende ambako ni nafuu zaidi.'
				},
				{
					title: 'Mawasiliano',
					body: 'Inatangaza violesura inavyoviunga mkono na njia za malipo inazokubali inapowasiliana, jambo linaloruhusu itifaki kubadilika bila makubaliano ya awali.'
				},
				{
					title: 'Usalama',
					body: 'Inatoa na kusimamia anwani na tokeni za uthibitishaji ambazo kila mwingiliano wa huduma unatambulishwa nazo.'
				},
				{
					title: 'Utegemezi',
					body: 'Inahakikisha huduma inaweza kufikia kile inachohitaji, popote katika mtandao ambako utegemezi huo unaendeshwa.'
				}
			],
			note: 'Hakuna kati ya hizo inayohitaji kujua programu inayoendeshwa ni ya kazi gani.'
		},
		steps: {
			heading: 'Kutoka usakinishaji hadi kipato',
			items: [
				{
					title: 'Sakinisha nodo',
					body: 'Amri moja kwenye Linux, kisakinishi kwenye Windows. Mashine yako inajiunga na mtandao na kuanza kugundua wenzake.'
				},
				{
					title: 'Weka bei yako na masaa',
					body: 'Mwambie nodi ni kiasi gani uchakataji wako unagharimu — ikiwa ni pamoja na umeme kama unataka kuuzingatia — na ni lini inapatikana.'
				},
				{
					title: 'Kubali kazi',
					body: 'Wenzake wanajadiliana moja kwa moja na nodi yako. Mizigo ya kazi iliyokubaliwa inaendeshwa ikiwa imefungwa ndani ya microVM, iliyotengwa na kila kitu kingine.'
				},
				{
					title: 'Lipwa',
					body: `Malipo yanachukuliwa mapema kwenye <a href="https://ergo-basics.github.io/" target="_blank" rel="noopener noreferrer">Ergo</a> au Bitcoin; sifa njema inaandikwa kadri kazi inavyotimizwa. Mchango unatuzwa; matokeo yanabaki kuweza kukaguliwa.`
				}
			]
		},
		roles: {
			heading: 'Upande mwingine wa mabadilishano',
			intro: 'Kukodisha PC yako ni nusu moja ya mtandao. Nusu nyingine ni kuweza <em>kuutumia</em> — na sifa zile zile zinazokulinda kama mwenyeji ndizo zinazofanya mtandao huu ustahili kununua kutoka kwake.',
			items: [
				{
					title: 'Wasanidi',
					body: 'Chapisha programu mara moja kama huduma iliyofungwa na inayotambulishwa kwa maudhui, na acha mtandao uihifadhi, uigundue, na kuikuza. Uwezo wa kurudia unatoka kwenye muundo wenyewe, si kwenye SLA ya mtoa huduma.',
					link: 'Kwa wasanidi →'
				},
				{
					title: 'Mawakala na watumiaji',
					body: 'Omba huduma kulingana na tatizo wanalolitatua na ulipe kwa kila utekelezaji. Hakuna akaunti ya wingu, hakuna kufungwa — na muhuri unathibitisha kwamba umepata programu halisi uliyoiomba.',
					link: 'Kwa watumiaji wa mwisho →'
				},
				{
					title: 'Wenyeji',
					body: 'Huyo ni wewe. Changia maunzi yoyote uliyonayo; safu ya uwakilishi pepe wa nodi inahakikisha mizigo ya kazi bado inapata mahali panapofaa, hata kati ya muundo tofauti wa vichakataji (CPU).'
				}
			]
		},
		cta: {
			heading: 'Washa mashine yako isiyotumika.',
			body: 'Kusakinisha nodi kunahitaji amri moja tu. Ni njia ya haraka zaidi ya kugundua thamani ya maunzi yako pale yasipofanya kitu kingine chochote.',
			actions: [
				'Endesha nodi',
				'Soma mfumo msingi'
			]
		}
	},
	developers: {
		meta: {
			title: 'Kwa wasanidi — jenga mara moja, endesha popote | Celaut',
			description: 'Unda huduma za Celaut: bainisha BOX, API, na wigo wa NET, ikabidhi kwa nodi moja, na uache mtandao ukisambaze na kuutekeleze. Hakuna miundombinu, hakuna mipangilio, hakuna jukwaa katikati.'
		},
		topbarTitle: 'Kwa wasanidi',
		index: {
			sections: {
				spec: 'Wazo',
				agnostic: 'Huendeshwa popote',
				distribute: 'Usambazaji',
				compose: 'Uunganishaji',
				payoff: 'Unachopata',
				distribution: 'Jinsi inavyoenea',
				steps: 'Kutoka msimbo hadi mtandao',
				tradeoffs: 'Unachobadilishana',
				roles: 'Wengine',
				cta: 'Anza'
			}
		},
		hero: {
			eyebrow: 'Wasanidi wa huduma',
			title: 'Jenga mara moja.',
			tagline: 'Kisha acha kufikiria kuhusu inaendeshwa wapi.',
			lede: 'Huduma ya Celaut si utekelezaji — ni vipimo. Eleza mazingira, kiunganishi, na wigo wa mtandao, ikabidhi kwa nodi moja tu, na mtandao unachukua jukumu kutoka hapo.',
			actions: [
				'Chunguza Celaut Registry',
				'Ona jinsi inavyofanya kazi'
			],
			stats: [
				{
					value: 'BOX · API · NET',
					label: 'vipengele vitatu — hivyo ndivyo vipimo vyote'
				},
				{
					value: 'Hakuna DevOps',
					label: 'nodi zinashughulikia utekelezaji; hakuna akaunti ya wingu ya kufungua'
				},
				{
					value: 'Uhakika',
					label: 'pembejeo zile zile, matokeo yale yale, kwenye nodi yoyote, wakati wowote'
				}
			]
		},
		scenes: {
			spec: {
				label: 'Wazo',
				beats: [
					{
						h: 'Hutekelezi. Unabainisha.',
						p: 'Hakuna seva ya kuandaa, hakuna picha ya kupeleka, hakuna mtiririko wa kazi wa kuuweka wa kijani. Huduma katika Celaut ni maelezo yaliyoandikwa ya kile inachohitaji ili kuendeshwa.'
					},
					{
						h: 'Vipengele vitatu. Hicho ndicho.',
						p: '<strong>BOX</strong> inaeleza mazingira ya utekelezaji — muundo wa maunzi, mfumo wa faili, vigezo vya mazingira, sehemu ya kuanzia, mipangilio. Inabainisha moja kwa moja muundo mzima wa faili badala ya kuelekeza kwenye picha ya nje, na hilo ndilo linaloweka utekelezaji kuwa wa kurudiwa.'
					},
					{
						h: 'Na jinsi dunia inavyoifikia.',
						p: '<strong>API</strong> inaeleza jinsi wateja na huduma nyingine wanavyozungumza nayo, pamoja na njia za malipo zinazokubaliwa na gharama. <strong>NET</strong> inataja mitandao ya nje itakayoifikia — kwa default huduma imetengwa, na chochote kinachozidi hilo kinatangazwa ndani ya vipimo vyenyewe, ili watumiaji wajue mapema mahali inaweza kwenda.',
						note: 'Inayoweza kubebeka, inayoweza kurudiwa, huru kutoka utegemezi wa wahusika wengine.'
					}
				]
			},
			agnostic: {
				label: 'Faida 01',
				beats: [
					{
						h: 'Chochote ulichoandika, kinapelekwa vile vile.',
						p: 'Celaut haikutaki uwekeze kwenye mfumo fulani, mazingira ya kuendesha, au SDK. Inataka mfumo wa faili na sehemu ya kuanzia.'
					},
					{
						h: 'Nodi haijali pia.',
						p: 'Huduma zinafuata <strong>kanuni ya sanduku jeusi</strong>: zinafanya kazi bila kutegemea maelezo ya nodi zinazoziendesha, na nodi zinaziendesha bila kuhitaji kuelewa zinachofanya.'
					},
					{
						h: 'Kwa hivyo nodi yoyote inayolingana itaikubali.',
						p: 'BOX inatangaza muundo mdogo wa maunzi (microarchitecture) inayolenga, ili nodi zijue kama zinalingana. Zaidi ya hilo, <strong>huduma yako inaweza kuendeshwa na yeyote kwenye nodi yoyote inayolingana</strong> — hicho ndicho mkataba wote.',
						note: 'Hakuna kufungwa, kwa sababu hakuna kitu cha kufungwa nacho.'
					}
				]
			},
			distribute: {
				label: 'Faida 02',
				beats: [
					{
						h: 'Ikabidhi kwa nodi moja.',
						p: 'Hauchapishi kwenye duka na husubiri ukaguzi. Msanidi anahitaji tu <strong>kutuma huduma kwa nodi moja au zaidi</strong>.'
					},
					{
						h: 'Kutoka hapo, mtandao unaibeba.',
						p: 'Nodi hizo zinashughulikia <strong>kusambaza huduma kwa nyingine</strong>. Hakuna orodha kuu ya usajili wa huduma — huduma zinasambaa moja kwa moja, hivyo hakuna kituo kimoja cha kushindwa wala mlinzi wa lango anayeamua kama umeruhusiwa kuingia.'
					},
					{
						h: 'Inaweza kugunduliwa, kama unavyotaka.',
						p: 'Nodi zinaweza pia <strong>kupakia huduma kwenye mfumo wa sifa njema</strong>, ili watumiaji na huduma nyingine waweze kuamua kama kuitumia, na lini. Huduma zinaweza kutangazwa kwenye orodha ya usajili ya blockchain — kama <strong>Sigma Reputation System</strong> kwenye Ergo — ili kuboresha mwonekano na imani.',
						note: 'Hakuna cha kujiandikisha. Hakuna anayechukua sehemu.'
					}
				]
			},
			compose: {
				label: 'Faida 03',
				beats: [
					{
						h: 'Huduma zinazoita huduma.',
						p: 'Huduma inaweza, kupitia nodi inayoiendesha, kuomba utekelezaji wa huduma nyingine — <strong>huduma zake za watoto</strong>. Mitiririko changamano ya kazi inajengwa kwa mchanganyiko, si kwa mipangilio ya uratibu.'
					},
					{
						h: 'Nodi inaamua watakapotua.',
						p: 'Nodi zinasimamia vielelezo vya huduma na kuamua kama kuviendesha kwa ndani au kugawa mzigo kati ya wenzake. Utegemezi ni tatizo ambalo nodi inatatua — inahakikisha huduma zinaweza kufikia kile zinachohitaji katika mtandao mzima.'
					},
					{
						h: 'Na huji kujua kamwe mahali.',
						p: '<strong>Huduma mzazi haijui watoto wake wanaendeshwa wapi.</strong> Kila mtoto anabainisha tu rasilimali anazohitaji. Wewe unaandika mchanganyiko; mtandao unatatua mahali pa kuweka.',
						note: 'Hakuna mratibu wa kupanga. Hakuna muundo wa kudumisha.'
					}
				]
			}
		},
		payoff: {
			heading: 'Muundo huu unakupa nini',
			items: [
				{
					title: 'Bainisha, usitekeleze',
					body: 'Huduma ni BOX (muundo wa maunzi, mfumo wa faili, mazingira, sehemu ya kuanzia, mipangilio), API, na wigo wa NET. Andika hilo na umemaliza — hakuna hatua ya utekelezaji ya kuwajibika nayo.'
				},
				{
					title: 'Inajitosheleza kwa muundo wake',
					body: 'BOX inaeleza muundo mzima wa faili unaohitajika na huduma, badala ya kuelekeza kwenye picha au ghala za nje. Hakuna orodha ya wahusika wengine inayoweza kupotea chini ya miguu yako.'
				},
				{
					title: 'Sanduku jeusi, kwa makusudi',
					body: 'Huduma zinafanya kazi bila kutegemea nodi zinazoziendesha. Huandiki kamwe msimbo ukilenga mazingira ya nodi fulani, kwa sababu huambiwi kamwe ni mazingira gani.'
				},
				{
					title: 'Inayoweza kurudiwa, si “jitihada bora zaidi”',
					body: 'Pembejeo zile zile daima zinazalisha matokeo yale yale, bila kujali inaendeshwa wapi au lini. Hapa uhakika ni sifa ya muundo, si ahadi ya mtoa huduma.'
				},
				{
					title: 'Mchanganyiko bila uratibu',
					body: 'Huduma inaweza, kupitia nodi yake, kuomba utekelezaji wa huduma za watoto. Mzazi hajui zinaendeshwa wapi; kila moja inabainisha tu rasilimali inazohitaji.'
				},
				{
					title: 'Sifa njema inayokusanyika',
					body: 'Kwa kuwa huduma ina uhakika na imetengwa kwa default, uthibitisho wa sifa njema uliorekodiwa muda mrefu uliopita bado unasema kitu cha kweli kuihusu leo.'
				}
			]
		},
		steps: {
			heading: 'Kutoka msimbo hadi kuendeshwa kwenye mtandao',
			items: [
				{
					title: 'Andika huduma',
					body: 'Lugha yoyote, muundo wowote. Kinachohitajika ni mfumo wa faili unaohitajika na amri inayoianzisha — si mfumo uliochagua.'
				},
				{
					title: 'Bainisha BOX, API, na NET',
					body: 'Eleza mazingira, jinsi waitaji wanavyozungumza na huduma, na ufikiaji gani wa mtandao wa nje inapaswa kuweza kuomba, kama upo.'
				},
				{
					title: 'Ipeleke kwa nodi',
					body: 'Nodi moja inatosha. Inasambaza huduma kwa wengine na inaweza kuichapisha kwenye mfumo wa sifa njema ili watumiaji na huduma nyingine waweze kuipata.'
				},
				{
					title: 'Acha mtandao uiendeshe',
					body: 'Nodi zinajadiliana gharama na kuamua kila kielelezo kinaendeshwa wapi. Wewe hupo katika mzunguko huo, na huna miundombinu yoyote ya kuiweka hai.'
				}
			]
		},
		distribution: {
			heading: 'Jinsi huduma inavyoenea hasa',
			intro: 'Hakuna duka la kuchapisha wala ukaguzi wa kusubiri. Huduma hukabidhiwa kwa nodi moja, na mtandao huipeleka kutoka hapo — kwa kawaida nje ya chaini, na kwa hiari juu yake.',
			items: [
				{
					title: 'Nodi kwa nodi kwa kawaida',
					body: 'Celaut haina <strong>orodha kuu ya usajili wa huduma</strong>. Huduma zinasambaa kati ya nodi moja kwa moja, hivyo zinaweza kupatikana moja kwa moja — na hakuna mlinzi wa lango anayeamua kama umeruhusiwa kuingia.'
				},
				{
					title: 'Kwenye daftari, ikiwa inastahili',
					body: 'Huduma zinaweza pia kutangazwa kwenye blockchain inayotekeleza orodha ya usajili — kama <strong>Sigma Reputation System</strong> kwenye Ergo — pale mwonekano na kumbukumbu inayoweza kukaguliwa vinapokuwa na thamani zaidi kuliko kubaki nje ya msururu wa data kabisa.'
				}
			]
		},
		tradeoffs: {
			heading: 'Mabadilishano unayoyafanya kwa kweli',
			intro: 'Leo, kuchapisha programu kunamaanisha kuchagua kati ya kuihifadhi mwenyewe na kuwaomba watu waiendeshe wao wenyewe. Chaguzi zote mbili zina gharama. Dai la Celaut ni finyu na maalum: linachukua faida za kila moja bila hasara zake — kwa gharama ya udhibiti wako juu ya huduma inayoendeshwa.',
			items: [
				{
					label: 'Huduma ya wavuti iliyohifadhiwa',
					good: 'Watumiaji hawahitaji miundombinu wala mipangilio.',
					bad: 'Huwezi kuthibitisha mfumo haujabadilika, na watumiaji lazima wakuamini kwa neno lako kwamba data za maombi yao hazitumiwi vibaya.'
				},
				{
					label: 'Msimbo wa chanzo wanaouendesha wenyewe',
					good: 'Wenye uhakika — mara ukishapakuliwa, huwezi kuubadilisha bila wao kujua — na data za maombi yao hazifiki kwako kamwe.',
					bad: 'Wanahitaji maunzi yenye uwezo na wanapaswa kuvumilia mipangilio, ambapo watu wengi hukata tamaa.'
				},
				{
					label: 'Huduma ya Celaut',
					good: 'Hakuna miundombinu ya kusimamia na hakuna cha kupanga, kwa sababu vipimo tayari vinajumuisha chombo, muundo wa maunzi, mahitaji ya mtandao, na kiunganishi.',
					bad: 'Unaachia udhibiti: huwezi kubadilisha, kupunguza, wala kutoa data kutoka kwa huduma mara inapokuwa nje huko. Hicho ndicho kilicho lengo.',
					highlight: true
				}
			]
		},
		roles: {
			heading: 'Sehemu iliyobaki ya mtandao',
			intro: 'Huduma yako inahitaji mahali pa kuendeshwa na mtu wa kuendeshwa kwa ajili yake. Wote wawili pia ni watu.',
			items: [
				{
					title: 'Waendeshaji wa nodi',
					body: 'Wanatoa maunzi na kuendesha chochote kinachoombwa, bila kuhitaji kuelewa huduma yako inafanya nini, kwa kubadilishana na malipo.',
					link: 'Kodisha PC yako →'
				},
				{
					title: 'Watumiaji wa mwisho',
					body: 'Wanaendesha huduma kwenye nodi na kulipia rasilimali za uchakataji zilizotumika — na wanaweza kuthibitisha kwamba kilichoendeshwa ni sawasawa na vile vipimo vilivyoeleza.',
					link: 'Kwa watumiaji wa mwisho →'
				},
				{
					title: 'Mfumo msingi',
					body: 'Muundo mzima: nodi, huduma, vipimo, uratibu kupitia mifumo ya sifa njema na malipo, na kwa nini yote hayo ni muhimu.',
					link: 'Soma karatasi →'
				}
			]
		},
		cta: {
			heading: 'Anzia kwenye matatizo yenyewe.',
			body: 'Celaut Registry ni orodha ya usajili ambapo mashujaa ni matatizo yenyewe: tafuta lengo, na upate huduma zinazolishughulikia, vipimo vyao, na sifa yao njema. Ni njia fupi zaidi kutoka “nijenge nini” hadi “nani anahitaji hili”.',
			actions: [
				'Chunguza Celaut Registry',
				'Soma mfumo msingi'
			]
		}
	},
	users: {
		meta: {
			title: 'Kwa watumiaji wa mwisho — iendeshe, lipia kilichotumika | Celaut',
			description: 'Endesha huduma kwenye nodi za Celaut na ulipie tu rasilimali za uchakataji zilizotumika. Hakuna akaunti, hakuna usajili wa kudumu, hakuna jukwaa katikati — huduma zinaendeshwa zikiwa zimetengwa na kwa uhakika, hivyo unapata sawasawa na vile vipimo vinavyoeleza.'
		},
		topbarTitle: 'Kwa watumiaji wa mwisho',
		index: {
			sections: {
				ask: 'Wazo',
				proof: 'Unachorudishiwa',
				sealed: 'Imefungwa',
				pay: 'Unacholipa',
				payoff: 'Unachopata',
				steps: 'Kutoka ombi hadi tokeo',
				tradeoffs: 'Unachobadilishana',
				roles: 'Wengine',
				cta: 'Anza'
			}
		},
		hero: {
			eyebrow: 'Watumiaji wa huduma',
			title: 'Iendeshe.',
			tagline: 'Lipia kilichotumika. Hakuna kingine.',
			lede: 'Endesha huduma kwenye nodi, pata matokeo, lipia uchakataji ulioutumia. Hakuna akaunti ya kuunda, hakuna usajili wa kufuta, na hakuna kampuni iliyoketi kati yako na mashine iliyofanya kazi hiyo.',
			actions: [
				'Chunguza Celaut Registry',
				'Ona jinsi inavyofanya kazi'
			],
			stats: [
				{
					value: 'Hakuna akaunti',
					label: 'hakuna cha kujiandikisha, hakuna cha kukuzuia'
				},
				{
					value: 'Kwa kila utekelezaji',
					label: 'unalipia tu rasilimali za uchakataji zilizotumika kikweli'
				},
				{
					value: 'Zilizotengwa',
					label: 'huduma zinaendeshwa zikiwa zimefungwa, na hazioni chochote wasichopewa'
				}
			]
		},
		scenes: {
			ask: {
				label: 'Wazo',
				beats: [
					{
						h: 'Uliza mtandao, si kampuni.',
						p: 'Unataka kitu kifanyike — kuendesha mfano, kuchambua mfuatano, kufanya boti ifanye biashara, kuchakata faili. Leo hilo linamaanisha kuchagua mtoa huduma na kufungua akaunti naye.'
					},
					{
						h: 'Nodi zinajibu moja kwa moja.',
						p: 'Celaut haina <strong>orodha kuu ya usajili wa huduma</strong>. Huduma zinasambazwa kati ya nodi moja kwa moja, na nodi zinatangaza violesura vinavyoviunga mkono na <strong>njia za malipo zinazokubali</strong> zinapowasiliana — hivyo hakuna kinachohitaji kukubaliwa na yeyote mapema.'
					},
					{
						h: 'Unashughulika na mashine inayofanya kazi.',
						p: 'Nodi yako inajadiliana gharama ya utekelezaji na mwenzake na kazi inafanyika. Hakuna <strong>jukwaa katikati</strong> linalochukua sehemu, kuweka sheria, au kuweza kukuondoa kwenye mtandao ambao hukuwahi kuujiunga.',
						note: 'Hakuna kujiandikisha. Hakuna usajili wa kudumu. Hakuna mtu wa katikati.'
					}
				]
			},
			proof: {
				label: 'Faida 01',
				beats: [
					{
						h: 'Unajuaje kile kilichoendeshwa kikweli?',
						p: 'Kwa huduma iliyohifadhiwa, huwezi kujua. Mwendeshaji hawezi kuthibitisha mfumo haujabadilika — hivyo zana inapokuwa maarufu, hakuna kinachozuia utendaji wake kushuka kimya kimya ili kukuelekeza kwenye mpya zaidi.'
					},
					{
						h: 'Hapa, huduma <em>ni</em> vipimo vyake.',
						p: 'Huduma inabainisha mazingira yake yote — muundo wa maunzi, mfumo wa faili, sehemu ya kuanzia, mipangilio. Badilisha lolote kati ya hayo na inakuwa <strong>huduma tofauti</strong>, si sasisho la kimya la ile uliyokuwa unaitumia.'
					},
					{
						h: 'Kwa hiyo matokeo yanaweza kurudiwa.',
						p: 'Kwa pembejeo zile zile, huduma <strong>daima inazalisha matokeo yale yale</strong>, bila kujali ni nodi gani inayoiendesha au lini. Hicho ndicho kinachofanya rekodi ya sifa njema kutoka miezi iliyopita bado ina thamani leo.',
						note: 'Uhakika ndio uthibitisho. Si ahadi — muundo wenyewe.'
					}
				]
			},
			sealed: {
				label: 'Faida 02',
				beats: [
					{
						h: 'Ombi lako si shughuli ya mtu mwingine.',
						p: 'Unapotuma mzigo wa kazi mahali fulani, swali la kweli ni: ni nani mwingine anayeweza kuuona katika njia yake.'
					},
					{
						h: 'Kila utekelezaji umetengwa.',
						p: 'Nodi inaendesha huduma kama <strong>kielelezo kilichotengwa</strong> — mashine pepe yake yenyewe. Kwa default huduma imekatwa kabisa kutoka mitandao ya nje, ikiweza kuzungumza tu na mzazi wake, watoto wake, na nodi inayoiendesha.'
					},
					{
						h: 'Na msanidi hayuko upande mwingine.',
						p: '<strong>Wasanidi wa huduma hawawezi kudhibiti, kubadilisha, au kutoa data kutoka kwa huduma</strong>, kwa sababu hawadhibiti nodi zinazoisambaza na kuiendesha. Ufikiaji wowote mpana wa mtandao lazima utangazwe kwenye vipimo, kwa uwazi, kabla hata hujaiendesha.',
						note: 'Imetengwa kwa default. Ufikiaji unaombwa, hauchukuliwi kuwa umepewa.'
					}
				]
			},
			pay: {
				label: 'Faida 03',
				beats: [
					{
						h: 'Unalipa kabla haijaendeshwa. Hakuna zaidi.',
						p: 'Watumiaji wanaendesha huduma kwenye nodi na <strong>wanalipa mapema kwa ajili ya ahadi ya rasilimali</strong>. Hicho ndicho uhusiano mzima wa kibiashara.'
					},
					{
						h: 'Hakuna kinachokusanyika ukiwa hutumii.',
						p: 'Hakuna nafasi maalum, hakuna daraja, hakuna kiwango cha chini cha kila mwezi. Malipo yanachukuliwa <strong>kabla</strong> kwa ajili ya rasilimali zitakazotumika; uthibitisho wa malipo ndio unaofungua ufikiaji. Dhamana ya nodi ni sifa yake njema, si ankara mwishoni.'
					},
					{
						h: 'Bei inatokana na soko, si ukurasa wa bei.',
						p: 'Nodi zinaweka gharama zake zenyewe na kushindana kwazo, na <strong>huduma zina gharama ya ziada ya sifuri</strong> — gharama ya kuendesha moja inaanguka kwa nodi — hivyo nyingi zinaanza bila malipo ili kujenga sifa njema. Mifumo ya malipo inabaki nje ya muundo msingi, hivyo hata ni kitabu gani cha hesabu kinachokamilisha malipo hakijawekwa pia.',
						note: 'Lipia kwa kila utekelezaji. Ondoka wakati wowote unapotaka. Hakuna cha kufuta.'
					}
				]
			}
		},
		payoff: {
			heading: 'Unachopata kikweli',
			items: [
				{
					title: 'Hakuna miundombinu ya kusimamia',
					body: 'Nodi zinashughulikia hayo. Hakuna mtoa huduma wa wingu wa kuchagua, hakuna mashine ya kuiweka hai, na hakuna kitu cha kuacha kikiendeshwa kati ya matumizi.'
				},
				{
					title: 'Hakuna mipangilio',
					body: 'Vipimo vya huduma tayari vinajumuisha jinsi chombo kinavyojengwa, muundo wa maunzi unaohitajika, mahitaji yake ya mtandao, na kiunganishi chake. Hakuna kati ya hayo ni jukumu lako kutatua.'
				},
				{
					title: 'Msanidi hana ufikiaji',
					body: 'Wasanidi wa huduma hawawezi kudhibiti, kubadilisha, au kutoa data kutoka kwa huduma — hawadhibiti nodi zinazoisambaza na kuiendesha.'
				},
				{
					title: 'Haiwezi kubadilika bila wewe kujua',
					body: 'Huduma ina uhakika: pembejeo zile zile zinazalisha matokeo yale yale, bila kujali ni lini au wapi inaendeshwa. Hakuna anayeweza kuidhoofisha kimya kimya ili kukuelekeza kwenye mpya zaidi.'
				},
				{
					title: 'Inahukumiwa kwa sifa njema, si uorodheshaji',
					body: 'Sifa njema inaishi kama rekodi kwenye kitabu cha hesabu, na kila mshiriki anapima vyanzo anavyoviamini. Hakuna ukurasa wa mbele wa uhariri unaoamua unachokiona.'
				},
				{
					title: 'Hakuna cha kutolewa kutoka',
					body: 'Ugunduzi ni moja kwa moja, bila orodha kuu ya usajili, hivyo hakuna akaunti ya kusimamishwa wala tangazo la kuondolewa.'
				}
			]
		},
		steps: {
			heading: 'Kutoka “nahitaji hili lifanyike” hadi matokeo',
			items: [
				{
					title: 'Pata huduma',
					body: 'Tafuta kulingana na tatizo unalotaka kutatua. Nodi zinagundua huduma moja kwa moja, na orodha za usajili kama Celaut Registry zinaunganisha matatizo na huduma zinazoyashughulikia.'
				},
				{
					title: 'Omba utekelezaji',
					body: 'Nodi yako inazungumza moja kwa moja na mwenzake anayeweza kuiendesha. Violesura na njia za malipo zinazokubaliwa zinatangazwa zinapowasiliana, hivyo hakuna kinachohitaji kukubaliwa mapema.'
				},
				{
					title: 'Inaendeshwa, ikiwa imefungwa',
					body: 'Nodi inaendesha huduma kama kielelezo kilichotengwa — mashine pepe yake yenyewe — bila ufikiaji zaidi ya kile vipimo vilivyoomba.'
				},
				{
					title: 'Lipa kabla',
					body: 'Nodi inalipwa mapema kwa ajili ya ahadi ya rasilimali, na uthibitisho wa malipo ndio unaofungua ufikiaji. Sifa njema ndiyo dhamana. Hakuna usajili, hakuna kiwango cha chini, hakuna ankara ya kudumu.'
				}
			]
		},
		tradeoffs: {
			heading: 'Dhidi ya chaguzi mbili ulizonazo leo',
			intro: 'Chukua boti ya biashara kama mfano. Sasa hivi, ama unakabidhi mkoba wako kwa huduma ya wavuti, au unatafuta chanzo na kuiendesha mwenyewe. Kila chaguo linakupa kitu na kinakugharimu kitu kingine.',
			items: [
				{
					label: 'Tumia huduma ya wavuti',
					good: 'Huendeshi miundombinu yoyote na hupangi chochote.',
					bad: 'Huwezi kuipa sifa njema, kwa sababu mwendeshaji hawezi kuthibitisha mfumo haujabadilika — na hawezi kukuhakikishia kwamba data za maombi yako hazitumiwi vibaya.'
				},
				{
					label: 'Endesha chanzo mwenyewe',
					good: 'Ina uhakika, na msanidi hana udhibiti wowote juu ya data za maombi yako.',
					bad: 'Unahitaji maunzi yenye uwezo wa kuiendesha, na unapaswa kushughulikia mipangilio — ambapo mara nyingi watu hukata tamaa na kurudi kwenye chaguo la kwanza.'
				},
				{
					label: 'Tumia huduma ya Celaut',
					good: 'Hakuna miundombinu, hakuna mipangilio, na msanidi bado hawezi kudhibiti, kubadilisha, wala kutoa data kutoka kwa huduma.',
					bad: 'Unalipia kwa kila utekelezaji, na unategemea mtandao kuwa na nodi iliyo tayari kuiendesha kwa bei unayokubali.',
					highlight: true
				}
			]
		},
		roles: {
			heading: 'Watu wengine kwenye mtandao',
			intro: 'Mtu fulani aliandika huduma na mashine ya mtu fulani inaiendesha. Majukumu yote mawili yapo wazi kwako pia.',
			items: [
				{
					title: 'Waendeshaji wa nodi',
					body: 'Wanatoa maunzi yanayoendesha kile unachoomba, kwa kubadilishana na malipo — bila kuhitaji kujua huduma inafanya nini.',
					link: 'Una maunzi ya ziada? →'
				},
				{
					title: 'Wasanidi wa huduma',
					body: 'Wanaandika huduma ambazo nodi yoyote inayolingana inaweza kuziendesha, na kuzikabidhi kwa mtandao badala ya kuzihifadhi wenyewe.',
					link: 'Kwa wasanidi →'
				},
				{
					title: 'Mfumo msingi',
					body: 'Nodi, huduma, vipimo, na mifumo ya sifa njema na malipo inayoruhusu pande zisizoaminiana kushirikiana bado.',
					link: 'Soma karatasi →'
				}
			]
		},
		cta: {
			heading: 'Anzia kwenye tatizo ulilonalo.',
			body: 'Celaut Registry ni orodha ya usajili iliyo kabisa kwenye msururu wa data na isiyo na seva, ambapo mashujaa ni matatizo yenyewe. Tafuta lengo na upate huduma zinazolishughulikia, vipimo halisi vya kulinganisha, majadiliano, na uorodheshaji unaotegemea sifa njema.',
			actions: [
				'Chunguza Celaut Registry',
				'Kodisha PC yako badala yake'
			]
		}
	},
	install: {
		meta: {
			title: 'Sakinisha Nodo — Celaut',
			description: "Sakinisha nodi ya Celaut (Nodo) kwenye Linux au Windows."
		},
		topbarTitle: 'Sakinisha Nodo',
		heading: 'Endesha Nodi ya Celaut',
		subtitle: 'Sakinisha <strong>Nodo</strong> na ujiunge na mtandao usio na kituo kikuu — gundua wenzako, endesha na ratibu huduma, na geuza mashine yako kuwa uchakataji unaoshirikiwa na usiozuilika na udhibiti.',
		tabs: {
			linux: 'Linux',
			windows: 'Windows',
			mac: 'macOS'
		},
		copy: 'Nakili',
		copied: 'Imenakiliwa ✓',
		linux: {
			heading: 'Linux',
			lead: 'Kuna njia tatu za kusakinisha Nodo kwenye Linux. Zinatofautiana kwa mtumiaji anayeendesha nodi. Zote tatu zinasakinisha huduma ileile ya systemd, <code>nodo.service</code>, inayoanza mashine inapowashwa na kujianzisha upya ikishindwa.',
			chooseHeading: 'Nitumie ipi?',
			recommend: '<strong>Huna uhakika? Tumia mtumiaji wa huduma.</strong> Ndilo chaguo bora kwa nodi inayowashwa kila wakati, na nodi haiendeshwi kama mtumiaji wako mwenyewe. Tumia usakinishaji bila sudo ikiwa unataka nodi iwe kwenye saraka yako ya nyumbani na unataka kuona kila amri ya root kabla haijaendeshwa.',
			recommended: 'Inapendekezwa',
			table: {
				mode: 'Njia',
				sudo: 'Inahitaji sudo',
				runsAs: 'Nodi ina\u00ADendeshwa kama',
				path: 'Faili ziko',
				reach: 'Nodi iliyo\u00ADdukuliwa inaweza kufikia',
				restart: 'Kuanzisha upya kuna\u00ADsimamisha VM',
				bestFor: 'Inafaa zaidi kwa'
			},
			check: 'Kagua',
			update: 'Sasisha',
			uninstall: 'Ondoa',
			modes: {
				serviceUser: {
					name: 'Mtumiaji wa huduma',
					sudo: 'Ndiyo, kwa kusaki\u00ADnisha',
					runsAs: 'Mtumiaji wa mfumo, <code>nodo</code>',
					reach: 'Faili za nodi yenyewe na mipangilio ya mtandao',
					restart: 'Ndiyo',
					bestFor: 'Seva au mashine inayo\u00ADwashwa kila wakati',
					intro: 'Endesha kisakinishi kwa sudo, na utaje mtumiaji wa nodi:',
					notes: [
						'Kisakinishi kinaunda mtumiaji wa mfumo <code>nodo</code> (saraka ya nyumbani <code>/var/lib/nodo</code>) na kumwongeza kwenye kikundi <code>kvm</code>. Nodo inasakinishwa kwenye <code>/nodo</code>.',
						'Nodi ina uwezo (capability) mmoja tu, <code>CAP_NET_ADMIN</code>. Cloud Hypervisor, QEMU na <code>virtiofsd</code> zinaendeshwa bila uwezo wowote.',
						'Kisakinishi kinakuongeza kwenye kikundi <code>nodo</code>, kwa hivyo bado unaweza kuhariri <code>/nodo/config.yaml</code>.',
						'<code>nodo update</code> inabakiza mtumiaji wa huduma. Ili kurudi kwenye nodi ya root, endesha kisakinishi tena kwa <code>--service-user root</code>. <code>nodo uninstall</code> haimfuti mtumiaji huyo.'
					]
				},
				withoutSudo: {
					name: 'Bila sudo',
					sudo: 'Hatua chache tu, zinazo\u00ADonyeshwa kabla ya kuen\u00ADdeshwa',
					runsAs: 'Wewe',
					reach: 'Faili zako na mipangilio ya mtandao',
					restart: 'Ndiyo',
					bestFor: 'Kompyuta yako mwenyewe, au kujaribu Nodo',
					intro: 'Endesha kisakinishi kama mtumiaji wako mwenyewe, bila sudo:',
					notes: [
						'Nodo inasakinishwa kwenye <code>~/.local/share/nodo</code> na amri ya <code>nodo</code> kwenye <code>~/.local/bin</code>. Faili zote ni zako. Ikiwa shell yako haipati <code>nodo</code>, fungua kipindi kipya cha kuingia.',
						'Baadhi ya hatua zinahitaji root: vifurushi vinavyokosekana, masafa katika <code>/etc/subuid</code>, kitengo cha systemd na, kwenye Ubuntu 23.10 na baadaye, wasifu wa AppArmor wa <code>virtiofsd</code>. Kisakinishi kinaonyesha kila amri, kinazihifadhi katika <code>install-privileged.sh</code>, na kinaziendesha kwa sudo tu ukikubali. Ili kizionyeshe tu, badilisha <code>bash</code> ya mwisho ya amri kuwa <code>bash -s -- --no-input</code>.',
						'Kwenye mashine mpya, kisakinishi kinaweza kusimama baada ya kuonyesha vifurushi vya kusakinisha. Visakinishe, kisha endesha amri ileile tena.',
						'Bila sudo, <code>nodo doctor</code> inakagua nodi tu. Ili iweze pia kurekebisha huduma, endesha <code>sudo ~/.local/bin/nodo doctor</code>.'
					]
				},
				root: {
					name: 'Root',
					sudo: 'Ndiyo, kwa kusaki\u00ADnisha',
					runsAs: '<code>root</code>',
					reach: 'Kila kitu kwenye mashine',
					restart: 'Hapana',
					bestFor: 'Usanidi rahisi zaidi, au VM zinazo\u00ADpaswa kuen\u00ADdelea kufanya kazi nodi inapo\u00ADanzishwa upya',
					intro: 'Endesha kisakinishi kwa sudo. Kinafanya hatua zote chenyewe:',
					notes: [
						'Nodi inaendeshwa kama root. Nodo inasakinishwa kwenye <code>/nodo</code>.',
						'VM zinaendelea kufanya kazi nodi inapoanzishwa upya, hata wakati wa <code>nodo update</code>.'
					]
				}
			},
			commonHeading: 'Vizuri kujua',
			common: [
				'Kwa mtumiaji wa huduma na bila sudo, VM zinaendeshwa ndani ya <code>nodo.service</code>. Kila mara huduma inapoanzishwa upya, zote husimama, hata kwa <code>nodo update</code> na <code>nodo daemon restart</code>. Wateja wa VM hizo lazima wazianzishe tena.',
				'Mashine moja inaendesha nodi moja: njia zote tatu zinasakinisha <code>nodo.service</code> ileile.',
				'Python, Java na <code>yq</code> zinasakinishwa ndani ya saraka ya nodi yenyewe, katika njia zote tatu.',
				'Nodo inaonyesha amri inayofungua mlango (port) wake wa gateway kwenye firewall yako (ufw, firewalld). Haibadilishi firewall hiyo yenyewe.'
			],
			rootlessNote: 'Kile ambacho kila njia inahitaji, na kwa nini: {link}.',
			manualNote: 'Kwa usakinishaji wa mkono kabisa, fuata {link}.',
			rootlessLink: 'Uendeshaji bila root (ROOTLESS.md, kwa Kiingereza)',
			manualLink: 'mwongozo wa mkono'
		},
		windows: {
			heading: 'Windows 11',
			intro: 'Pakua na endesha kisakinishi rasmi:',
			download: 'Pakua Nodo-Setup.exe',
			notes: [
				'Kisakinishi kinaunda kiotomatiki mfumo wa Linux uliotengwa maalum kwa ajili ya Nodo, ili nodi iendeshwe ikitengwa na sehemu iliyobaki ya mfumo wako.',
				'Hakuna mipangilio ya mkono ya mazingira ya Linux inayohitajika.'
			]
		},
		mac: {
			heading: 'macOS',
			intro: 'Kisakinishi asili cha macOS <strong>bado hakipatikani</strong>.',
			notes: [
				'Msaada kwa macOS umepangwa. Wakati huo huo, unaweza kuendesha nodi kwenye mashine ya Linux au VM ya Linux.',
				'Fuata {link} kwa masasisho.'
			],
			repoLink: 'ghala la Nodo'
		}
	},
	paradigm: {
		meta: {
			title: 'Celaut — Karatasi Rasmi',
			description: 'Celaut: muundo usio na kituo kikuu kwa ubunifu na usambazaji wa programu — karatasi rasmi.'
		},
		topbarTitle: 'Karatasi Rasmi',
		toc: 'Yaliyomo',
		tocNav: 'Jedwali la yaliyomo',
		systemBehaviorHeading: 'Tabia ya mfumo',
		executionHeading: 'Utekelezaji wa huduma',
		balancerHeading: 'Ulinganishaji wa mzigo wa huduma'
	},
	/* /blog — chrome only; the posts themselves are markdown in $lib/blog. */
	blog: {
		meta: {
			title: 'Celaut — Blogu',
			description: 'Insha kuhusu mahali pa kompyuta iliyogatuliwa katika uchumi wa AI.'
		},
		topbarTitle: 'Blogu',
		read: 'Soma makala →',
		back: '← Makala zote'
	},

	viz: {
		home: {
			generation: 'kizazi {n}',
			lifeRule: 'majirani 2 au 3: hai · sawasawa 3: kuzaliwa',
			oneProtocol: 'itifaki moja ambayo kila mtu lazima aiendeshe',
			networkSplits: 'badilisha sheria na mtandao unagawanyika',
			whereOverlap: 'zinazungumza ambako panafanana',
			noVote: 'hakuna kupiga kura · hakuna kuhamishwa · hakuna fork',
			blackBox: 'sanduku jeusi',
			input: 'pembejeo',
			output: 'matokeo',
			box: 'BOX',
			environment: 'mazingira',
			api: 'API',
			interface: 'kiunganishi',
			nets: [
				'bitcoin-mainnet',
				'ipfs',
				'nostr',
				'google.com',
				'family-photos.lan',
				'api.weather.gov',
				'pg-cluster-a'
			],
			netsCompact: [
				'bitcoin',
				'ipfs',
				'google.com',
				'family-photos',
				'nostr',
				'weather-api'
			],
			zoom: {
				source: 'celaut.proto · message Service',
				box: {
					title: 'BOX · Container',
					rows: [
						'architecture — CPU na mazingira inayohitaji',
						'filesystem — kila faili ndani yake, si jina la image',
						'init — entrypoint na jinsi inavyoanza',
						'config_declaration — faili zipi ni usanidi',
						'resources — at_init na at_most',
						'environment_variables — zimetangazwa pamoja na miundo yake'
					]
				},
				api: {
					title: 'API · Kiolesura',
					rows: [
						'slot — mlango na usafirishaji anaouzungumza',
						'protocol_stack — protokali za mlango huo',
						'mu_per_call — bei ya kila mbinu',
						'payment_contracts — ledgers inazokubali',
						'gharama ya kudumu ya kuanzisha, kisha gharama kwa matumizi'
					]
				},
				net: {
					title: 'NET · Network',
					rows: [
						'kiingizo kimoja kwa kila eneo la mawasiliano inaloweza kufikia',
						'tags / prose / formal — jinsi eneo hilo linavyoitwa',
						'protocol_stack — kile wenzao hao wanapaswa kuzungumza',
						'environment_variable — wenzao gani wanahesabika kuwa wake',
						'kutotangaza chochote hapa ni kutokuwa na njia yoyote ya nje'
					]
				}
			},
			net: 'NET',
			netDeclared: 'NET · imetangazwa kwenye vipimo',
			nowhereElse: 'na hakuna mahali pengine',
			itsNodeItsParent: 'nodi yake · mzazi wake',
			aService: 'huduma moja',
			children: 'watoto',
			whatTheySpend: 'wanachotumia, si walipo',
			developersShort: 'wasanidi · kinachohitajika',
			developersLong: 'wasanidi · kinachohitajika, kinachotumika',
			operatorsShort: 'waendeshaji · panapoendeshwa',
			operatorsLong: 'waendeshaji · panapoendeshwa, gharama yake',
			thisNode: 'nodi hii',
			aPeer: 'mwenzake',
			cost: 'gharama {value}',
			oneInput: 'pembejeo moja',
			when: [
				'sasa',
				'baada ya mwaka mmoja',
				'kwenye maunzi mengine'
			],
			identicalEveryTime: 'inafanana, kila wakati',
			reputationLedger: 'sifa njema · rekodi kwenye kitabu cha hesabu',
			sourcesYouTrust: 'vyanzo unavyoviamini',
			principles: {
				consequences: [
					'→ hakuna itifaki ya kukubaliana',
					'→ chombo, kiolesura, upeo',
					'→ sifa inayobaki na maana yake'
				],
				derivedFrom: 'kingine chote kinatokana na hivi'
			},
			firstWhatSources: 'kwanza: vyanzo vyangu vinasemaje kuhusu hilo?',
			rightShort: '2 vCPU · dakika 30',
			rightLong: 'haki ya 2 vCPU · dakika 30',
			paymentRights: 'malipo ⇄ haki juu ya rasilimali',
			outcomeRecorded: 'matokeo yanaingia kwenye rekodi yake',
			nextStranger: 'na hicho ndicho mgeni ajaye atakachosoma',
			requester: 'anayeomba',
			node: 'nodi'
		},
		developers: {
			box: 'BOX',
			api: 'API',
			net: 'NET',
			service: 'huduma',
			anyCompatibleNode: 'nodi yoyote inayolingana',
			optionalRegistry: 'orodha ya usajili ya sifa njema ya hiari',
			yourService: 'huduma yako',
			itsNode: 'nodi yake',
			neverFindOut: 'huji kujua kamwe mahali'
		},
		users: {
			you: 'wewe',
			noAccount: 'hakuna akaunti',
			eachPeerItsUnit: 'kila nodi inatoa bei kwa kile inachokubali',
			whatYouAsked: 'ulichoomba',
			whatNodeRuns: 'kinachoendeshwa na nodi',
			identicalItRuns: 'inafanana — inaendeshwa',
			microvm: 'microVM',
			destroyed: 'imeharibiwa',
			theDeveloper: 'msanidi',
			theHostMachine: 'mashine mwenyeji',
			computeUsed: 'uchakataji ulioutumia kikweli',
			whatYouPay: 'unacholipia',
			chargingStops: 'kazi inakamilika — malipo yanasimama',
			subscription: 'usajili, unaotoza bila kujali hilo'
		},
		depin: {
			electricityCost: 'gharama yako ya umeme',
			priceYouSet: 'bei uliyoiweka',
			availableWindow: 'inapatikana 22:00 – 07:00',
			marginCovered: 'faida iliyofunikwa'
		}
	}
};
