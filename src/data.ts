export type EvidenceStatus = 'VERIFIED' | 'ANNOUNCED' | 'HISTORICAL' | 'INFERRED' | 'UNVERIFIED'
export type Entity = { id:string; name:string; category:string; layer:string; summary:string; role:string; status:EvidenceStatus; sources:string[]; journey:string[] }
export type Relationship = { id:string; from:string; to:string; type:string; status:EvidenceStatus; description:string; sources:string[] }
export type Source = { id:string; title:string; publisher:string; date:string; url:string; note:string }

export const journey = [
  {id:'prevention',label:'Prevention & health promotion',short:'Prevention',description:'Population health, risk reduction and health promotion.'},
  {id:'detection',label:'Early detection & screening',short:'Early detection',description:'Screening, risk identification and earlier intervention.'},
  {id:'emergency',label:'Emergency response',short:'Emergency',description:'Urgent access, ambulance response and acute pathways.'},
  {id:'access',label:'Access & navigation',short:'Access',description:'Finding care, eligibility, referrals and navigation.'},
  {id:'diagnosis',label:'Diagnosis',short:'Diagnosis',description:'Clinical assessment, diagnostics and connected records.'},
  {id:'treatment',label:'Treatment & procedures',short:'Treatment',description:'Care delivery across hospitals, clinics and specialist services.'},
  {id:'medication',label:'Medication',short:'Medication',description:'Prescribing, dispensing, medicine access and adherence.'},
  {id:'recovery',label:'Recovery & rehabilitation',short:'Recovery',description:'Rehabilitation, recovery and post-acute support.'},
  {id:'continuity',label:'Long-term care & follow-up',short:'Continuity',description:'Chronic care, monitoring and continuity across providers.'}
]

export const entities: Entity[] = [
  {id:'patient',name:'Patient & Population',category:'Central reference point',layer:'centre',summary:'The centre of the observatory. Every system capability and relationship is assessed through its implications for people, access, experience and health outcomes.',role:'Impact lens — not an organization.',status:'INFERRED',sources:[],journey:journey.map(x=>x.id)},
  {id:'doh',name:'Department of Health – Abu Dhabi',category:'Regulator / Government',layer:'organization',summary:'The health-sector regulator for Abu Dhabi and the source of key policy, standards and health information exchange requirements.',role:'Sets regulatory direction and standards; Malaffi is identified as a strategic initiative of DoH.',status:'VERIFIED',sources:['S1','S4','S5'],journey:['prevention','detection','emergency','access','diagnosis','treatment','continuity']},
  {id:'m42',name:'M42',category:'Health group',layer:'organization',summary:'An Abu Dhabi-based global health group formed through the combination of G42 Healthcare and Mubadala Health.',role:'A major healthcare group within the Abu Dhabi ecosystem; its subsidiaries and partnerships need to be mapped individually.',status:'VERIFIED',sources:['S2','S3'],journey:['diagnosis','treatment','medication','recovery','continuity']},
  {id:'adhds',name:'Abu Dhabi Health Data Services (ADHDS)',category:'Health data / technology',layer:'organization',summary:'A M42 company established through a public-private partnership with DoH, and identified by DoH as the operator of Malaffi.',role:'Operates Malaffi, Abu Dhabi’s health information exchange.',status:'VERIFIED',sources:['S1','S2'],journey:['access','diagnosis','treatment','continuity']},
  {id:'malaffi',name:'Malaffi',category:'Health information exchange',layer:'enabler',summary:'Abu Dhabi’s health information exchange, connecting health information across participating facilities and supporting access to longitudinal patient records.',role:'Enables secure health information exchange and patient record access.',status:'VERIFIED',sources:['S1','S6','S7'],journey:['access','diagnosis','treatment','continuity']},
  {id:'riayati',name:'Riayati',category:'National health information exchange',layer:'enabler',summary:'The UAE national unified medical record platform referenced by DoH as integrated with Malaffi.',role:'National-level health information exchange integration.',status:'VERIFIED',sources:['S1'],journey:['access','diagnosis','treatment','continuity']},
  {id:'nabidh',name:'NABIDH',category:'Health information exchange',layer:'enabler',summary:'Dubai’s health information exchange, referenced by DoH as integrated with Malaffi.',role:'Cross-emirate health information exchange integration.',status:'VERIFIED',sources:['S1'],journey:['access','diagnosis','treatment','continuity']},
  {id:'siemens',name:'Siemens Healthineers',category:'Health technology company',layer:'organization',summary:'A global health technology company. A partnership with M42 is recorded in the prototype source register and requires claim-level verification before stronger conclusions are drawn.',role:'Potential technology and innovation partner; scope and outcomes should be evidenced separately.',status:'ANNOUNCED',sources:['S10','S13'],journey:['detection','diagnosis','treatment']},
  {id:'mubadala',name:'Mubadala',category:'Sovereign investor',layer:'organization',summary:'Abu Dhabi’s sovereign investor and one of the parties involved in the formation of M42 through the combination of Mubadala Health and G42 Healthcare.',role:'Investment and strategic ownership context for M42’s formation.',status:'VERIFIED',sources:['S3','S4','S5'],journey:['diagnosis','treatment','recovery','continuity']},
  {id:'g42',name:'G42',category:'Technology group',layer:'organization',summary:'An Abu Dhabi-based technology group and one of the parties involved in the formation of M42 through G42 Healthcare.',role:'Technology and corporate formation context for M42.',status:'VERIFIED',sources:['S3','S4','S5'],journey:['detection','diagnosis','treatment','continuity']},
  {id:'seha',name:'SEHA',category:'Healthcare provider network',layer:'organization',summary:'A historically significant Abu Dhabi healthcare provider network. Current organizational structure and relationships require a fresh review.',role:'Historical ecosystem context; do not treat this record as a verified current operating entity.',status:'HISTORICAL',sources:['S12'],journey:['emergency','access','diagnosis','treatment','recovery']},
  {id:'orion',name:'Orion Health',category:'Health technology company',layer:'organization',summary:'A historical technology relationship appears in the initial research prototype. Current contractual or operational status has not been established.',role:'Historical context only until current evidence is located.',status:'HISTORICAL',sources:['S6'],journey:['access','diagnosis','continuity']}
]

export const relationships: Relationship[] = [
  {id:'R1',from:'doh',to:'malaffi',type:'STRATEGIC_INITIATIVE',status:'VERIFIED',description:'DoH identifies Malaffi as a key strategic initiative.',sources:['S1']},
  {id:'R2',from:'adhds',to:'malaffi',type:'OPERATES',status:'VERIFIED',description:'DoH identifies ADHDS as the operator of Malaffi.',sources:['S1']},
  {id:'R3',from:'adhds',to:'m42',type:'PART_OF',status:'VERIFIED',description:'DoH describes ADHDS as a M42 company. This relationship is represented as company/group affiliation, not as an operating mandate.',sources:['S1']},
  {id:'R4',from:'adhds',to:'doh',type:'PUBLIC_PRIVATE_PARTNERSHIP',status:'VERIFIED',description:'DoH states that ADHDS was established as a public-private partnership with DoH.',sources:['S1']},
  {id:'R5',from:'malaffi',to:'riayati',type:'INTEGRATES_WITH',status:'VERIFIED',description:'DoH states that Malaffi is integrated with the national Riayati platform.',sources:['S1']},
  {id:'R6',from:'malaffi',to:'nabidh',type:'INTEGRATES_WITH',status:'VERIFIED',description:'DoH states that Malaffi is integrated with Dubai’s NABIDH platform.',sources:['S1']},
  {id:'R7',from:'g42',to:'m42',type:'CO_FOUNDED',status:'VERIFIED',description:'G42 Healthcare combined with Mubadala Health to form M42.',sources:['S3','S4']},
  {id:'R8',from:'mubadala',to:'m42',type:'CO_FOUNDED',status:'VERIFIED',description:'Mubadala Health combined with G42 Healthcare to form M42.',sources:['S3','S4']},
  {id:'R9',from:'m42',to:'siemens',type:'PARTNERSHIP',status:'ANNOUNCED',description:'A partnership is listed in the initial research register; scope, implementation and outcomes need further verification.',sources:['S10','S13']}
]

export const sources: Source[] = [
  {id:'S1',title:'Malaffi — Abu Dhabi’s Health Information Exchange',publisher:'Department of Health – Abu Dhabi',date:'Updated 10 Aug 2026',url:'https://www.doh.gov.ae/en/programs-initiatives/malaffi',note:'Primary source for Malaffi, ADHDS operation, public-private partnership, facility connections, patient portal and integration with Riayati and NABIDH.'},
  {id:'S2',title:'Abu Dhabi Health Data Services (ADHDS)',publisher:'M42',date:'Official company page',url:'https://m42.ae/',note:'Corporate context. Use DoH as the primary source for the specific operator and PPP claims.'},
  {id:'S3',title:'Who We Are',publisher:'M42',date:'Official company page',url:'https://m42.ae/who-we-are/',note:'Corporate description of M42 and its formation.'},
  {id:'S4',title:'G42 and Mubadala launch M42',publisher:'Abu Dhabi Media Office',date:'17 Apr 2023',url:'https://www.mediaoffice.abudhabi/en/health/g42-and-mubadala-launch-m42/',note:'Official announcement of M42 formation through combining G42 Healthcare and Mubadala Health.'},
  {id:'S5',title:'Mubadala and G42 join forces to create a new healthcare entity',publisher:'Abu Dhabi Media Office',date:'Oct 2022',url:'https://www.mediaoffice.abudhabi/en/health/mubadala-and-g42-join-forces-to-create-a-new-healthcare-entity/',note:'Earlier announcement of the planned combination; announcement is not evidence of later operating outcomes.'},
  {id:'S6',title:'Malaffi health information exchange background',publisher:'Healthcare IT News',date:'2019',url:'https://www.healthcareitnews.com/',note:'Historical secondary context. Exact article URL and claim should be checked before public citation.'},
  {id:'S7',title:'Abu Dhabi health information exchange integration',publisher:'Department of Health – Abu Dhabi',date:'Historical source reference',url:'https://www.doh.gov.ae/',note:'General source placeholder retained from the prototype; replace with an exact page before relying on it.'},
  {id:'S10',title:'M42 and Siemens Healthineers partnership',publisher:'M42 / Siemens Healthineers',date:'21 Oct 2026 (prototype reference)',url:'https://www.siemens-healthineers.com/',note:'Partnership record from the original prototype. Exact announcement and scope require verification.'},
  {id:'S12',title:'SEHA historical ecosystem reference',publisher:'Gulf News',date:'Historical',url:'https://gulfnews.com/',note:'Historical context only; not evidence of current organizational status.'},
  {id:'S13',title:'Siemens Healthineers company profile',publisher:'Siemens Healthineers',date:'Company profile',url:'https://www.siemens-healthineers.com/',note:'Company background, not independent evidence of a specific M42 partnership.'}
]

export const statusMeta: Record<EvidenceStatus,{label:string;className:string}> = {
  VERIFIED:{label:'Verified',className:'verified'},
  ANNOUNCED:{label:'Announced',className:'announced'},
  HISTORICAL:{label:'Historical',className:'historical'},
  INFERRED:{label:'Inferred',className:'inferred'},
  UNVERIFIED:{label:'Unverified',className:'unverified'}
}