// Landing content in a language other than English, for the pages that quote
// an exam outside its own landing: a country homepage in that language lists
// each test with its landing's facts answer ("Über jede Prüfung"). Server only.
// Register a landing here when its country homepage is in its language: a
// native exam's base landing (detheorie.de) and a translation that becomes its
// country's page language (esdgt.es, ptimt.pt).

/** One exam landing in one language (lib/landings/<examId>.<lang>.json),
 *  rendered by components/exam/TranslatedExamLanding.tsx. */
export interface TranslatedLandingContent {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  breadcrumb: { home: string; allTests: string; current: string };
  h1: string;
  subtitle: string;
  facts: {
    h2: string;
    answer: string;
    tigertest: string;
    rows: { label: string; value: string }[];
    footnote: string;
    /** The official source in this language; defaults to EXAM_FACTS[id].source (English). */
    source?: { name: string; url: string };
  };
  howItWorks: { h2: string; cards: { h3: string; p: string }[] };
  topics: { h2: string; p: string; items: string[] };
  howToPass: { h2: string; steps: { h3: string; p: string }[] };
  faqTitle: string;
  faqLink?: { prompt: string; href: string; label: string };
  faqs: { q: string; a: string }[];
  finalCta: { h2: string; p: string };
}
import nocarbNb from "@/lib/landings/nocarb.nb.json";
import detheorieDe from "@/lib/landings/detheorie.de.json";
import esdgtEs from "@/lib/landings/esdgt.es.json";
import ptimtPt from "@/lib/landings/ptimt.pt.json";
import escapcondEs from "@/lib/landings/escapcond.es.json";
import espoliciaEs from "@/lib/landings/espolicia.es.json";
import esguardiaEs from "@/lib/landings/esguardia.es.json";
import esvigilanteEs from "@/lib/landings/esvigilante.es.json";
import demotorradDe from "@/lib/landings/demotorrad.de.json";
import deaevoDe from "@/lib/landings/deaevo.de.json";
import de34aDe from "@/lib/landings/de34a.de.json";
import deheilprDe from "@/lib/landings/deheilpr.de.json";
import dejagdDe from "@/lib/landings/dejagd.de.json";
import ptcamPt from "@/lib/landings/ptcam.pt.json";
import pttvdePt from "@/lib/landings/pttvde.pt.json";
import ptvigilPt from "@/lib/landings/ptvigil.pt.json";
import setrafikSv from "@/lib/landings/setrafik.sv.json";
import semotoSv from "@/lib/landings/semoto.sv.json";
import sejaktSv from "@/lib/landings/sejakt.sv.json";
import semedbSv from "@/lib/landings/semedb.sv.json";
import dkteoriDa from "@/lib/landings/dkteori.da.json";
import dkindfoedDa from "@/lib/landings/dkindfoed.da.json";
import itpatenteIt from "@/lib/landings/itpatente.it.json";
import deeinbDe from "@/lib/landings/deeinb.de.json";
import esccseEs from "@/lib/landings/esccse.es.json";
import itnauticaIt from "@/lib/landings/itnautica.it.json";
import frciviqueFr from "@/lib/landings/frcivique.fr.json";
import frvtcFr from "@/lib/landings/frvtc.fr.json";
import frcodeFr from "@/lib/landings/frcode.fr.json";
import frcacesFr from "@/lib/landings/frcaces.fr.json";
import frmotoFr from "@/lib/landings/frmoto.fr.json";
import plteoriaPl from "@/lib/landings/plteoria.pl.json";
import plcpcPl from "@/lib/landings/plcpc.pl.json";
import plaplikPl from "@/lib/landings/plaplik.pl.json";
import plbronPl from "@/lib/landings/plbron.pl.json";
import nlbromNl from "@/lib/landings/nlbrom.nl.json";
import nlmotoNl from "@/lib/landings/nlmoto.nl.json";
import nlwftNl from "@/lib/landings/nlwft.nl.json";
import nltheorieNl from "@/lib/landings/nltheorie.nl.json";
import itceliIt from "@/lib/landings/itceli.it.json";
import itcilsIt from "@/lib/landings/itcils.it.json";
import ita2It from "@/lib/landings/ita2.it.json";
import itcilsb2It from "@/lib/landings/itcilsb2.it.json";
import dkmedborgerDa from "@/lib/landings/dkmedborger.da.json";
import dkjagtDa from "@/lib/landings/dkjagt.da.json";
import fitheoryFi from "@/lib/landings/fitheory.fi.json";
import fihuntFi from "@/lib/landings/fihunt.fi.json";
import hukreszHu from "@/lib/landings/hukresz.hu.json";
import huelsosegHu from "@/lib/landings/huelsoseg.hu.json";
import hubiztHu from "@/lib/landings/hubizt.hu.json";
import rodrpcivRo from "@/lib/landings/rodrpciv.ro.json";
import grdrivingEl from "@/lib/landings/grdriving.el.json";
import grcitizenEl from "@/lib/landings/grcitizen.el.json";
import bedrivingNl from "@/lib/landings/bedriving.nl.json";
import bedrivingFr from "@/lib/landings/bedriving.fr.json";
import bevrachtNl from "@/lib/landings/bevracht.nl.json";
import betoelatingNl from "@/lib/landings/betoelating.nl.json";
import befsmavzNl from "@/lib/landings/befsmavz.nl.json";
import grsecurityEl from "@/lib/landings/grsecurity.el.json";
import grinsureEl from "@/lib/landings/grinsure.el.json";
import roadmedRo from "@/lib/landings/roadmed.ro.json";
import rorezidRo from "@/lib/landings/rorezid.ro.json";
import sehpSv from "@/lib/landings/sehp.sv.json";
import defischDe from "@/lib/landings/defisch.de.json";
import desbfDe from "@/lib/landings/desbf.de.json";
import nobatNb from "@/lib/landings/nobat.nb.json";
import nomcNb from "@/lib/landings/nomc.nb.json";
import nosamfunnNb from "@/lib/landings/nosamfunn.nb.json";
import nojegerNb from "@/lib/landings/nojeger.nb.json";
import nodrosjeNb from "@/lib/landings/nodrosje.nb.json";
import huhorgaszHu from "@/lib/landings/huhorgasz.hu.json";
import attheorieDe from "@/lib/landings/attheorie.de.json";
import huhajoHu from "@/lib/landings/huhajo.hu.json";
import brordemPt from "@/lib/landings/brordem.pt.json";
import de34dDe from "@/lib/landings/de34d.de.json";
import nlwftpeszNl from "@/lib/landings/nlwftpesz.nl.json";
import nlwftspNl from "@/lib/landings/nlwftsp.nl.json";
import noldNb from "@/lib/landings/nold.nb.json";
import nolvNb from "@/lib/landings/nolv.nb.json";
import jpipJa from "@/lib/landings/jpip.ja.json";
import jpjdlaJa from "@/lib/landings/jpjdla.ja.json";
import huvadaszHu from "@/lib/landings/huvadasz.hu.json";
import mxgtoEs from "@/lib/landings/mxgto.es.json";
import krhistKo from "@/lib/landings/krhist.ko.json";
import krdriveKo from "@/lib/landings/krdrive.ko.json";

const LANDINGS: Record<string, TranslatedLandingContent> = {
  "nocarb.nb": nocarbNb as TranslatedLandingContent,
  "detheorie.de": detheorieDe as TranslatedLandingContent,
  "esdgt.es": esdgtEs as TranslatedLandingContent,
  "ptimt.pt": ptimtPt as TranslatedLandingContent,
  "escapcond.es": escapcondEs as TranslatedLandingContent,
  "espolicia.es": espoliciaEs as TranslatedLandingContent,
  "esguardia.es": esguardiaEs as TranslatedLandingContent,
  "esvigilante.es": esvigilanteEs as TranslatedLandingContent,
  "demotorrad.de": demotorradDe as TranslatedLandingContent,
  "deaevo.de": deaevoDe as TranslatedLandingContent,
  "de34a.de": de34aDe as TranslatedLandingContent,
  "deheilpr.de": deheilprDe as TranslatedLandingContent,
  "dejagd.de": dejagdDe as TranslatedLandingContent,
  "ptcam.pt": ptcamPt as TranslatedLandingContent,
  "pttvde.pt": pttvdePt as TranslatedLandingContent,
  "ptvigil.pt": ptvigilPt as TranslatedLandingContent,
  "setrafik.sv": setrafikSv as TranslatedLandingContent,
  "semoto.sv": semotoSv as TranslatedLandingContent,
  "sejakt.sv": sejaktSv as TranslatedLandingContent,
  "semedb.sv": semedbSv as TranslatedLandingContent,
  "dkteori.da": dkteoriDa as TranslatedLandingContent,
  "dkindfoed.da": dkindfoedDa as TranslatedLandingContent,
  "itpatente.it": itpatenteIt as TranslatedLandingContent,
  "deeinb.de": deeinbDe as TranslatedLandingContent,
  "esccse.es": esccseEs as TranslatedLandingContent,
  "itnautica.it": itnauticaIt as TranslatedLandingContent,
  "frcivique.fr": frciviqueFr as TranslatedLandingContent,
  "frvtc.fr": frvtcFr as TranslatedLandingContent,
  "frcode.fr": frcodeFr as TranslatedLandingContent,
  "frcaces.fr": frcacesFr as TranslatedLandingContent,
  "frmoto.fr": frmotoFr as TranslatedLandingContent,
  "plteoria.pl": plteoriaPl as TranslatedLandingContent,
  "plcpc.pl": plcpcPl as TranslatedLandingContent,
  "plaplik.pl": plaplikPl as TranslatedLandingContent,
  "plbron.pl": plbronPl as TranslatedLandingContent,
  "nlbrom.nl": nlbromNl as TranslatedLandingContent,
  "nlmoto.nl": nlmotoNl as TranslatedLandingContent,
  "nlwft.nl": nlwftNl as TranslatedLandingContent,
  "nltheorie.nl": nltheorieNl as TranslatedLandingContent,
  "itceli.it": itceliIt as TranslatedLandingContent,
  "itcils.it": itcilsIt as TranslatedLandingContent,
  "ita2.it": ita2It as TranslatedLandingContent,
  "itcilsb2.it": itcilsb2It as TranslatedLandingContent,
  "dkmedborger.da": dkmedborgerDa as TranslatedLandingContent,
  "dkjagt.da": dkjagtDa as TranslatedLandingContent,
  "fitheory.fi": fitheoryFi as TranslatedLandingContent,
  "fihunt.fi": fihuntFi as TranslatedLandingContent,
  "hukresz.hu": hukreszHu as TranslatedLandingContent,
  "huelsoseg.hu": huelsosegHu as TranslatedLandingContent,
  "hubizt.hu": hubiztHu as TranslatedLandingContent,
  "rodrpciv.ro": rodrpcivRo as TranslatedLandingContent,
  "grdriving.el": grdrivingEl as TranslatedLandingContent,
  "grcitizen.el": grcitizenEl as TranslatedLandingContent,
  "bedriving.nl": bedrivingNl as TranslatedLandingContent,
  "bedriving.fr": bedrivingFr as TranslatedLandingContent,
  "bevracht.nl": bevrachtNl as TranslatedLandingContent,
  "betoelating.nl": betoelatingNl as TranslatedLandingContent,
  "befsmavz.nl": befsmavzNl as TranslatedLandingContent,
  "grsecurity.el": grsecurityEl as TranslatedLandingContent,
  "grinsure.el": grinsureEl as TranslatedLandingContent,
  "roadmed.ro": roadmedRo as TranslatedLandingContent,
  "rorezid.ro": rorezidRo as TranslatedLandingContent,
  "sehp.sv": sehpSv as TranslatedLandingContent,
  "defisch.de": defischDe as TranslatedLandingContent,
  "desbf.de": desbfDe as TranslatedLandingContent,
  "nobat.nb": nobatNb as TranslatedLandingContent,
  "nomc.nb": nomcNb as TranslatedLandingContent,
  "nosamfunn.nb": nosamfunnNb as TranslatedLandingContent,
  "nojeger.nb": nojegerNb as TranslatedLandingContent,
  "nodrosje.nb": nodrosjeNb as TranslatedLandingContent,
  "huhorgasz.hu": huhorgaszHu as TranslatedLandingContent,
  "attheorie.de": attheorieDe as TranslatedLandingContent,
  "huhajo.hu": huhajoHu as TranslatedLandingContent,
  "brordem.pt": brordemPt as TranslatedLandingContent,
  "de34d.de": de34dDe as TranslatedLandingContent,
  "nlwftpesz.nl": nlwftpeszNl as TranslatedLandingContent,
  "nlwftsp.nl": nlwftspNl as TranslatedLandingContent,
  "nold.nb": noldNb as TranslatedLandingContent,
  "nolv.nb": nolvNb as TranslatedLandingContent,
  "jpip.ja": jpipJa as TranslatedLandingContent,
  "jpjdla.ja": jpjdlaJa as TranslatedLandingContent,
  "huvadasz.hu": huvadaszHu as TranslatedLandingContent,
  "mxgto.es": mxgtoEs as TranslatedLandingContent,
  "krhist.ko": krhistKo as TranslatedLandingContent,
  "krdrive.ko": krdriveKo as TranslatedLandingContent,
};

/** The landing content of `examId` in `lang`, if one is registered. */
export function landingContent(examId: string, lang: string): TranslatedLandingContent | undefined {
  return LANDINGS[`${examId}.${lang}`];
}
