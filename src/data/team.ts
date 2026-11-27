import type { TeamMember } from "./types";
export const team: TeamMember[] = [
  {
    slug: "shahid-bashir",
    name: "Dr. Shahid Bashir, PhD",
    initials: "SB",
    role: "Scientific Director",
    expertise: "Clinical neuroscience · Neurotechnology · Translational research",
    bio: "Neuroscientist with more than 20 years of international research experience across Switzerland, the United States, Singapore, South Korea and Saudi Arabia.",
    biography: [
      "PhD in Neurophysiology from the University of Fribourg, Switzerland, and postdoctoral training at Harvard Medical School. Author of more than 210 peer-reviewed publications. Serves on two task forces of the International League Against Epilepsy (ILAE) Diagnostic Methods Commission and on the ILAE EEG Platform Initiative for the Eastern Mediterranean Region. Maintains active research collaborations with Harvard and Boston Children's Hospital, Nanyang Technological University (Singapore) and Hallym University (South Korea).",
      "Research focuses on non-invasive brain stimulation (TMS, tDCS, tACS), cortical neurophysiology, rare genetic epilepsies, neurodevelopmental disorders, neurodegeneration, stroke rehabilitation, biomarkers, and global burden of disease research.",
      "Role at NeuroZehn: Scientific leadership, research strategy, international partnerships, clinical neuroscience, neurotechnology and translational research programmes.",
    ],
  },
  {
    slug: "mirza-obaid-baig",
    name: "Dr. Mirza Obaid Baig",
    initials: "MB",
    role: "Neurorehabilitation and neuromodulation",
    affiliation:
      "Head of Department (Clinical) and Assistant Professor, Riphah International University",
    expertise: "Neurorehabilitation · Non-invasive brain stimulation · Clinical trials",
    bio: "Clinician-researcher specialising in neurorehabilitation and non-invasive neuromodulation, with a focus on translating scalable, low-cost brain-based therapies into everyday clinical practice.",
    biography: [
      "His work explores how targeted cortical stimulation, such as transcranial direct current stimulation (tDCS), and narrow-band green light therapy can be paired with structured physical and cognitive rehabilitation to promote neuroplasticity, reduce chronic neurological pain and migraine burden, and accelerate functional recovery.",
    ],
    profile: [
      {
        heading: "Research interests and expertise",
        items: [
          "Neurorehabilitation and functional recovery: motor and sensory recovery following stroke, acquired brain injury and neurological disorders, integrating neuromodulation with task-specific rehabilitation.",
          "Non-invasive brain stimulation (tDCS): optimising electrode montages, dosing protocols and safety standards for motor learning, cognitive enhancement and pain modulation.",
          "Photoneuromodulation (green light therapy): investigating narrow-band (~525 nm) green light exposure as a non-pharmacological intervention for migraine, photophobia, central sensitisation and chronic pain management.",
          "Low-resource clinical translation: developing safe, affordable and reproducible neuromodulation protocols suitable for Pakistani clinical settings and supervised home-based care.",
        ],
      },
      {
        heading: "Contribution to NeuroZehn",
        items: [
          "Lead and support the neuromodulation domain: help shape NeuroZehn's clinical research agenda in non-invasive brain stimulation and sensory neuromodulation, ensuring protocols adhere to international safety and ethics guidelines.",
          "Clinical protocol and resource development: author plain-language educational guides in English and Urdu explaining neurorehabilitation and non-invasive stimulation honestly, setting realistic expectations without overpromising outcomes.",
          "Mentorship and research supervision: supervise students, physical therapists and early-career clinicians in designing rigorous clinical trials, systematic reviews and rehabilitation outcome studies.",
        ],
      },
      {
        heading: "Proposed courses and research activities",
        items: [
          "Workshop / short course: Foundations of tDCS and Non-Invasive Neuromodulation in Neurorehabilitation. A practical module for clinicians and graduate students covering cortical targeting (10–20 EEG system), safety screening, sham-controlled trial design, and integration with motor and cognitive therapy.",
          "Clinical research initiative: Comparative and Combined Efficacy of tDCS and Narrow-Band Green Light Therapy. Multi-centre observational registries and randomised controlled trials in Pakistan evaluating non-pharmacological relief for chronic migraine, neuropathic pain and post-stroke recovery.",
          "Public and patient education series: evidence-based guides and community sessions on non-drug approaches to headache management, neuroplasticity and realistic rehabilitation pathways.",
        ],
      },
    ],
    publications: [
      "Ahmad, N., Nazeer, H., Naseer, N., Obaid Baig, M., Shakil, S., & Tong, K. Y. (2026). Offline and simulated-online fNIRS decoding of ankle movements for prospective exo-ankle control: a pilot study in healthy adults and ankle-impaired patients. Frontiers in Neuroergonomics, 7, 1726286. https://doi.org/10.3389/fnrgo.2026.1726286",
      "Nasir, R., Baig, M. O., Abualait, T., Obaid, S., Jadoon, I. J., Al-hussain, F., & Bashir, S. (2026). Effects of vagal nerve stimulation on pain frequency and intensity in chronic migraine in adults: A randomized controlled trial. Physiological Reports, 14(7), e70843. https://doi.org/10.14814/phy2.70843",
      "Mahmood, A., Baig, M. O., Obaid, S., Abualait, T., & Bashir, S. (2025). Green Light and Transcranial Direct Current Stimulation in Migraine Patients: A Preliminary Randomized Control Trial. Brain Sciences, 15(11), 1209. https://doi.org/10.3390/brainsci15111209",
      "Haleem, M. H., Baig, M. O., Abualait, T., Yoo, W. K., Obaid, S., & Bashir, S. (2025). Effects of transcranial direct current stimulation combined with motor relearning program on strength and balance in stroke patients. PeerJ, 13, e18925. https://doi.org/10.7717/peerj.18925",
      "Shakeb, S., Obaid Baig, M., Abualait, T., Obaid, S., Yoo, W. K., & Bashir, S. (2024). Effects of anodal transcranial direct current stimulation on postural stability in subacute stroke: A randomized control trial. Physiological Reports, 12(19), e70067. https://doi.org/10.14814/phy2.70067",
    ],
    links: [
      { label: "ORCID", href: "https://orcid.org/0000-0002-2487-3151" },
      {
        label: "Google Scholar",
        href: "https://scholar.google.com/citations?hl=en&user=x6izoDoAAAAJ&view_op=list_works&sortby=pubdate",
      },
    ],
  },
  {
    slug: "syed-shahid-habib",
    name: "Prof. Syed Shahid Habib",
    initials: "SH",
    role: "Clinical neurophysiology",
    expertise: "Neurological diagnostics · EEG · Neurophysiological biomarkers",
    bio: "Professor and consultant in clinical neurophysiology, with expertise in the clinical assessment and investigation of neurological disorders.",
    biography: [
      "Role at NeuroZehn: Clinical neurophysiology, neurological diagnostics, EEG-related research, and clinical interpretation of neurophysiological biomarkers.",
    ],
  },
  {
    slug: "aamir-malik",
    name: "Prof. Aamir Malik",
    initials: "AM",
    role: "Artificial intelligence and computational neuroscience",
    affiliation:
      "Professor, Faculty of Information Technology, Brno University of Technology, Czech Republic · Head, Cognitive & Neural Engineering (CANE) Research Group",
    expertise: "Machine learning · EEG · Cognitive assessment",
    bio: "Specialist in artificial intelligence and computational neuroscience, developing methods for analysing brain signals and images and for the early detection of stress, anxiety and depression.",
    profile: [
      {
        heading: "Research interests and expertise",
        items: [
          "Cognitive skills assessment: multimodal assessment of the six cognitive domains specified in the APA DSM-5.",
          "Non-invasive brain measurements: computational methods and algorithms for analysing signals and images from EEG, ECG, fNIRS, MEG and fMRI.",
          "Early detection of affective disorders: early detection of stress, anxiety and depression using multimodal approaches including EEG, ear-EEG, body signals, speech, text, handwriting and face images.",
          "Biofeedback: biofeedback and neurofeedback methods such as HRV biofeedback and frequency-based neurofeedback.",
        ],
      },
      {
        heading: "Contribution to NeuroZehn",
        items: [
          "Methods and algorithm development: help develop AI-based computational techniques for mental health and cognitive problems.",
          "Mentorship and research supervision: supervise students, researchers and early-career faculty in teaching, research, publications and grant writing.",
        ],
      },
      {
        heading: "Proposed courses and research activities",
        items: [
          "Workshops and short courses: fundamentals of analysing brain EEG signals, lifestyle interventions for early-stage affective disorders, biofeedback technologies, and neuroimaging.",
          "Research initiative: support writing grant applications and executing research projects, nationally and internationally.",
        ],
      },
    ],
    publications: [
      "Hussain, Y., Zaheer, M., Khan, A., & Malik, A. (2026). Depression detection using deep learning and large language models from multimodalities. Frontiers in Digital Health, 8, 1–10.",
      "Zaheer, M. A., & Malik, A. S. (2026). Unveiling Neural Signatures: A Comprehensive Review of EEG Biomarkers in Stress, Anxiety, and Depression. IEEE Transactions on Affective Computing, 17(1), 61–76.",
      "Nosheen, T., Jurkojć, J., Wodarski, P., Jawed, S., & Malik, A. (2026). Joint-Level Motor Imagery Decoding in fNIRS via a Unified Pairwise Machine Learning Framework. In Medical Image Computing and Computer Assisted Intervention – MICCAI 2026 (pp. 322–331). Springer Nature.",
      "Hussain, Y., Suraweera, S., & Malik, A. (2025). Unraveling Cognitive Impairments in Mental and Neurological Disorders: A Biomarker-Based Mapping Framework. Neuroscience and Biobehavioral Reviews, 180, 106426.",
    ],
    links: [
      {
        label: "Google Scholar",
        href: "https://scholar.google.com/citations?user=wgdxIH0AAAAJ&hl=en&oi=ao",
      },
    ],
  },
  {
    slug: "kaleem-maqsood",
    name: "Dr. Kaleem Maqsood",
    initials: "KM",
    role: "Molecular neuroscience and computational therapeutics",
    affiliation: "Biomedical researcher, United States",
    expertise: "Molecular neuroscience · Multi-omics · Computational drug discovery",
    bio: "Biomedical researcher based in the United States, specialising in molecular neuroscience, quantitative proteomics, single-cell genomics (scRNA-seq and ATAC-seq), integrative multi-omics and computational drug discovery. He holds a PhD in Physiology from the University of the Punjab, Pakistan, and previously served as an Assistant Professor at Lahore Garrison University.",
    biography: [
      "His research combines LC-MS/MS-based protein profiling, molecular and biochemical assays, experimental pathology, and R/Python-based computational analysis. He works with single-cell RNA sequencing, ATAC-seq and multi-omics approaches to investigate cellular heterogeneity, gene regulation and disease-associated molecular signatures. In ongoing independent analyses of Parkinson's Progression Markers Initiative (PPMI) data, he studies cerebrospinal-fluid and plasma proteomics in relation to Parkinson's disease status, progression and clinical measurements. His computational therapeutics interests include molecular docking, molecular dynamics (MD) simulations, virtual screening and drug discovery.",
      "His broader research includes cardiovascular and inflammatory biomarkers, experimental therapeutics, disease modelling and computational biomedical research. He is interested in connecting molecular target discovery with in-silico therapeutic evaluation and subsequent experimental validation. He served as Assistant Professor of Zoology at Lahore Garrison University (2025–2026) and was an MPhil Gold Medalist.",
    ],
    profile: [
      {
        heading: "Research interests and expertise",
        items: [
          "Neurodegeneration and PPMI-based Parkinson's research: CSF and plasma proteomics, disease-status comparisons, longitudinal clinical associations and statistically supported biomarker prioritisation.",
          "Proteomics and protein biomarker discovery: LC-MS/MS methods, quantitative protein analysis and translation of molecular findings into testable biomarker hypotheses.",
          "Bioinformatics and integrative multi-omics: proteomic, transcriptomic, epigenomic and clinical data integration, statistical modelling, quality control, reproducible R/Python workflows and molecular signature discovery.",
          "Single-cell genomics (scRNA-seq and ATAC-seq): data processing, clustering and annotation, differential expression, chromatin accessibility, gene-regulatory analysis and cross-modality integration.",
          "Molecular and experimental biology: PCR/qPCR, ELISA, biochemical assays, histopathology and experimental rodent models.",
          "Computational drug discovery and therapeutics: structure-based virtual screening, molecular docking, MD simulations and assessment of candidate ligand–target interactions as hypothesis-generating steps in preclinical research.",
          "Machine learning and reproducible research: interpretable models, transparent validation, reproducible computational pipelines and scientific visualisation.",
        ],
      },
      {
        heading: "Contribution to NeuroZehn",
        items: [
          "Molecular biomarker research: help design collaborative projects on neurodegenerative disorders, especially Parkinson's disease, integrating molecular measurements with clinical phenotypes.",
          "Integrated multi-omics research: develop reproducible pipelines connecting scRNA-seq, ATAC-seq, proteomic and transcriptomic signatures to clinical phenotypes and longitudinal outcomes.",
          "Computational therapeutics and target prioritisation: support exploratory drug-discovery collaborations using molecular docking, MD simulations and in-silico evaluation of candidate targets, with appropriate experimental follow-up.",
          "Experimental–computational integration: work with laboratory and clinical partners to translate candidate molecular findings into feasible follow-up studies.",
          "Research training and mentorship: guide students and early-career researchers in study design, quantitative data analysis, research reporting and scientific writing.",
          "Collaborative research development: contribute to multidisciplinary proposals, joint manuscripts, data-management standards and partnerships with universities and clinical investigators.",
        ],
      },
      {
        heading: "Proposed courses and research activities",
        paragraphs: [
          "Subject to institutional resources and partnership arrangements:",
        ],
        items: [
          "Introduction to bioinformatics for neuroscience: public datasets, experimental design, biological data structures, quality control and interpretation.",
          "Proteomics and biomarker discovery workshop: protein profiling strategies, basic LC-MS/MS principles, differential analysis and validation considerations.",
          "R and Python for biomedical research: data cleaning, visualisation, hypothesis testing, regression modelling and reproducible reporting.",
          "Computational drug discovery workshop: protein and ligand preparation, molecular docking fundamentals, MD simulation concepts, trajectory analysis, and the limitations and validation of in-silico findings.",
          "Multi-omics and PPMI-based Parkinson's disease research: integrating CSF/plasma protein measurements, molecular signatures and longitudinal clinical outcomes, with attention to statistical validation.",
          "Single-cell RNA-seq and ATAC-seq analysis: cell annotation, clustering, differential expression, chromatin accessibility, gene regulation, multi-omic integration and interpretation of cell-state signatures.",
          "Collaborative research projects: student-led secondary analysis of ethically and legally accessible datasets, with a focus on reproducibility and publishable research questions.",
        ],
      },
    ],
    publications: [
      "Plasma protein biomarkers for long COVID-19: Predictors of symptom severity and mortality risk. Clinica Chimica Acta (2025). doi:10.1016/j.cca.2025.120350",
      "Serum decorin and biglycan levels as predictive biomarkers for lung fibrosis severity and mortality risk in COVID-19 patients. Frontiers in Medicine (2024). doi:10.3389/fmed.2024.1463433",
      "Comparative machine learning models for early prediction of preterm birth from maternal serum biomarkers. BMC Pregnancy and Childbirth (2026). doi:10.1186/s12884-026-08784-0",
      "Lipid, cardiac and inflammatory biomarkers in children with cerebral palsy: A cross-sectional comparative study. Egyptian Pediatric Association Gazette (2025). doi:10.1186/s43054-025-00401-7",
      "A multi-dataset meta-analysis identifies core mRNA and lncRNA networks associated with autism spectrum disorder. Research Square preprint (2026). https://doi.org/10.21203/rs.3.rs-8700783/v1",
    ],
    publicationNote:
      "Ongoing research: Parkinson's disease biomarker discovery using Parkinson's Progression Markers Initiative (PPMI) data, including CSF/plasma proteomics and longitudinal clinical outcomes, with complementary analysis of published single-cell transcriptomic datasets. This work is not yet published, and use of PPMI data does not imply a formal appointment to PPMI.",
  },
  {
    slug: "soyiba-jawed",
    name: "Dr. Soyiba Jawed",
    initials: "SJ",
    role: "EEG and computational neuroscience",
    affiliation:
      "Assistant Professor and Head of the Postgraduate Program, Department of Computer and Software Engineering, CEME, NUST, Pakistan",
    expertise: "EEG · Computational neuroscience · Machine learning",
    bio: "Assistant Professor and Head of the Postgraduate (PG) Program in the Department of Computer and Software Engineering at the College of Electrical and Mechanical Engineering (CEME), National University of Sciences and Technology (NUST), Pakistan. She is an IEEE Senior Member and a Professional Engineer of the Pakistan Engineering Council.",
    biography: [
      "Previously, she was affiliated with the Cognitive and Neural Engineering (CANE) Research Group in the Faculty of Information Technology at Brno University of Technology, Czech Republic, where her research focused on preventive mental health, cognitive and neural engineering, and neurofeedback. Before that, she worked at the Centre for Intelligent Signal and Imaging Research (CISIR) at Universiti Teknologi PETRONAS (UTP), Malaysia, and was earlier associated with Bahria University, Islamabad Campus.",
      "Dr. Jawed has received several academic awards and research grants, including the UTP Graduate Assistantship Award for her PhD studies, the Faculty Development Program Award for her Master's studies, and the Erasmus Mundus Grant, as well as multiple international travel grants. She has published in leading conference proceedings, including MICCAI, and in peer-reviewed, high-impact journals, including top-2% IEEE Transactions journals.",
    ],
    profile: [
      {
        heading: "Research interests and expertise",
        paragraphs: [
          "Her research sits at the intersection of biomedical signal processing, neuroscience and artificial intelligence, with a focus on mental healthcare and cognition.",
        ],
        items: [
          "Biomedical signal processing: EEG, ERP, fMRI and fNIRS analysis, including preprocessing, feature extraction and artifact handling.",
          "Brain connectivity analysis: functional connectivity and network-level characterisation of brain activity in health and disease.",
          "AI, machine learning and deep learning in mental healthcare: automated EEG-based identification and diagnosis, including interpretable models for conditions such as alcohol use disorder and major depressive disorder.",
          "Cognition and learning: EEG correlates of memory retrieval and learning styles, including real-time identification of visual learners from raw EEG.",
          "Neurofeedback and preventive mental health: closed-loop approaches to stress mitigation and cognitive training.",
          "Current direction: EEG-based neuromarkers for early Alzheimer's disease, linking low-cost EEG with fMRI network measures.",
        ],
      },
      {
        heading: "Contribution to NeuroZehn",
        paragraphs: [
          "Dr. Jawed contributes as a researcher, mentor and connector between engineering and clinical neuroscience.",
        ],
        items: [
          "Technical expertise in EEG, ERP and brain-connectivity analysis and in machine and deep learning for neural data, supporting members and students with study design, analysis pipelines and interpretation.",
          "Mentoring students and early-career researchers through the NUST postgraduate programme, with supervised projects in neuro-AI, neural signal processing and mental-health applications.",
          "Building collaborations between engineering groups, clinicians and industry partners, drawing on experience across Pakistan, Malaysia and the Czech Republic.",
          "Promoting reproducible EEG workflows, open and well-documented datasets, and sound ethical practice for human-subjects neural data.",
          "Outreach through seminars, talks and workshops that make neuroscience and neurotechnology accessible to students and the wider community.",
        ],
      },
      {
        heading: "Proposed courses and research activities",
        items: [
          "Hands-on EEG signal processing workshop: acquisition, preprocessing, artifact removal, time-frequency analysis and feature extraction.",
          "Machine and deep learning for neural signals: classification and interpretable modelling of EEG for clinical and cognitive applications, with attention to validation and avoiding data leakage.",
          "Brain connectivity and multimodal analysis: EEG and fMRI network methods and their combination.",
          "Neurofeedback and preventive mental health: principles, protocol design and evaluation of neurofeedback and stress-mitigation approaches.",
          "Research methods for neuro-AI: study design, sample-size planning, ethics and responsible handling of neural data.",
          "Collaborative research projects: student-led and cross-disciplinary projects on EEG-based biomarkers, cognitive assessment and mental-health technologies.",
        ],
      },
    ],
    publications: [
      "Jawed, S., Faye, I., & Malik, A. S. (2024). Deep learning-based assessment model for real-time identification of visual learners using raw EEG. IEEE Transactions on Neural Systems and Rehabilitation Engineering, 32, 378–390. doi:10.1109/TNSRE.2024.3351694",
      "Mrázek, V., Jawed, S., Arif, M., & Malik, A. S. (2023). Effective EEG feature selection for interpretable MDD (major depressive disorder) classification. In Proc. Genetic and Evolutionary Computation Conference (GECCO), Lisbon, 1427–1435. doi:10.1145/3583131.3590398",
      "Jawed, S., Malik, A. S., Rashid, R. B. A., & Saad, M. N. M. (2022). Deep learning-based diagnosis of alcohol use disorder (AUD) using EEG. In Proc. IEEE 12th International Conference on Consumer Electronics (ICCE-Berlin), 1–5.",
      "Jawed, S., Amin, H. U., Malik, A. S., & Faye, I. (2020). Hemispheric asymmetries in electroencephalogram oscillations for long-term memory retrieval in healthy individuals. Brain Sciences, 10(12), 1–11.",
      "Jawed, S., Amin, H. U., Malik, A. S., & Faye, I. (2019). Classification of visual and non-visual learners using electroencephalographic alpha and gamma activities. Frontiers in Behavioral Neuroscience, 13, 86. doi:10.3389/fnbeh.2019.00086",
    ],
  },
  {
    slug: "hamid-khan",
    name: "Dr. Hamid Khan",
    initials: "HK",
    role: "Human genetics and neurodevelopmental disorders",
    affiliation:
      "Postdoctoral Research Fellow, Institute of Brain Science and Brain-Inspired Research, Shandong First Medical University, China",
    expertise: "Autism genetics · Exome sequencing · Epigenetics",
    bio: "Human geneticist who studies the genetic and epigenetic basis of autism spectrum disorder and other neurodevelopmental conditions. His work combines exome sequencing in consanguineous families, DNA methylation analysis and variant interpretation to improve genetic diagnosis in under-represented South Asian populations.",
    biography: [
      "Dr. Khan is a Postdoctoral Research Fellow at the Institute of Brain Science and Brain-Inspired Research, Shandong First Medical University & Shandong Academy of Medical Sciences, Jinan, China, where he joined in February 2025 and works under Prof. Li. His current research addresses the epigenetics of autism spectrum disorder (ASD), with a focus on DNA methylation, alongside exome-based studies of neurodevelopmental and neurogenetic disorders in Pakistani families.",
      "He received his PhD in Biotechnology, specialising in Human Genetics, from the International Islamic University, Islamabad (IIUI) in 2024. His doctoral research on the molecular genetics of ASD included a six-month research placement in the MiND laboratory at the Centre for Addiction and Mental Health (CAMH), University of Toronto, Canada. This work led to a study of biallelic variants in 36 Pakistani families and trios with ASD, published in Scientific Reports in 2024. His earlier Master's research examined the genetics of oculocutaneous albinism.",
      "He has published in peer-reviewed journals including Genetics in Medicine, Scientific Reports, BMC Medical Genomics and PLOS ONE, and was awarded a provincial research grant during his postdoctoral fellowship. He is a member of the American Society of Human Genetics (ASHG) and an active peer reviewer, mainly of autism-related manuscripts, for MDPI, Frontiers, Springer and Wiley journals.",
    ],
    profile: [
      {
        heading: "Research interests and expertise",
        items: [
          "Genetics of ASD and neurodevelopmental disorders: gene and variant discovery in families and trios, with an emphasis on recessive (biallelic) inheritance.",
          "Exome sequencing and variant interpretation: family-based whole-exome sequencing, ACMG/AMP variant classification, homozygosity-by-descent mapping and copy number variant (CNV) analysis.",
          "Epigenetics and DNA methylation: methylation profiling in ASD, including sex-specific patterns, the growing focus of his postdoctoral work.",
          "Rare neurogenetic and sensory disorders: PLA2G6-associated neurodegeneration, INPP4A-related neurodevelopmental disorder, inherited retinal disease and oculocutaneous albinism.",
          "Gut-brain axis and environment: microbiome, immune and environmental contributors to brain health, including sex-specific mechanisms in ASD and the effect of air pollution on neurovascular disease.",
          "Population brain health and bioinformatics: burden analyses of neurological disease using Global Burden of Disease (GBD) data, and R-based analysis of sequencing data, including RNA-seq.",
        ],
      },
      {
        heading: "Contribution to NeuroZehn",
        items: [
          "Genetics and genomics leadership: lead NeuroZehn's work on the genetics of autism and neurodevelopmental disorders, advising members on study design, sequencing strategy and variant interpretation.",
          "Family-based research: develop studies in Pakistan and the wider region, drawing on experience of recruiting and consenting consanguineous families and on collaborations in Pakistan, China, Canada, the United Kingdom and Saudi Arabia.",
          "Mentorship: guide students and early-career researchers in genetics and epigenetics, from project design and data analysis through to manuscript preparation.",
          "Research output: strengthen NeuroZehn's publications through joint reviews, evidence syntheses and original manuscripts.",
          "Outreach: clear, accurate material on autism genetics, genetic testing and consanguinity for families, clinicians and therapists.",
        ],
      },
      {
        heading: "Proposed courses and research activities",
        items: [
          "Foundations of human and neurogenetics: inheritance patterns, consanguinity and the genetic architecture of neurodevelopmental and neurological disorders.",
          "Hands-on exome sequencing workshop: from a raw variant list to a clinical report, covering filtering, annotation, ACMG/AMP classification and the use of ClinVar and gnomAD.",
          "DNA methylation and epigenomics of brain disorders: study design and analysis of methylation data in R, using publicly available datasets.",
          "Autism genetics for clinicians and therapists: what genetic testing can and cannot tell families, and when to refer.",
          "Research methods and scientific writing: literature searching, narrative and systematic reviews, manuscript preparation and responding to peer review.",
          "Collaborative research projects: student-led projects on gene discovery in families with neurodevelopmental disorders, DNA methylation in ASD and regional burden-of-disease analyses.",
        ],
      },
    ],
    publications: [
      "Khan H, Harripaul R, Mikhailov A, Herzi S, Bowers S, Ayub M, Shabbir MI, Vincent JB. Biallelic variants identified in 36 Pakistani families and trios with autism spectrum disorder. Scientific Reports. 2024;14(1):9230. doi:10.1038/s41598-024-57942-x",
      "Khan H, Zahid M, Shabbir MI, Ahmed A, Khan B, Kiyani MM, Abualait T, Bashir S, Li HT. Unravelling homozygous PLA2G6 variants in Pakistani individuals with diverse clinical manifestations via whole exome sequencing. BMC Medical Genomics. 2025;18(1):178. doi:10.1186/s12920-025-02258-6",
      "Rawlins LE, Maroofian R, Cannon SJ, [...], Khan H, [...], Crosby AH. Elucidating the clinical and genetic spectrum of inositol polyphosphate phosphatase INPP4A-related neurodevelopmental disorder. Genetics in Medicine. 2025;27(2):101278. doi:10.1016/j.gim.2024.101278",
      "Tareen JK, Khan H, Ghani S, et al. Whole exome sequencing reveals pathogenic variants in CNGA3, CACNA1F, and RPGRIP1 in consanguineous Pakistani families with diverse retinal phenotypes. PLOS ONE. 2025;20(7):e0327176. doi:10.1371/journal.pone.0327176 (co-first author)",
      "Khan J, Asif S, Ghani S, Khan H, et al. Mutational spectrum associated with oculocutaneous albinism and Hermansky-Pudlak syndrome in nine Pakistani families. BMC Ophthalmology. 2024;24(1):345. doi:10.1186/s12886-024-03611-6",
      "Khan H, Wang YM, Iftikhar I, Arif B, Khan B, Kiyani MM, Al-Hussain F, Bashir S, Li HT. Gut-brain axis mechanisms and microbiome abnormalities in autism spectrum disorder and therapeutic implications. Current Neuropharmacology. 2026 (online ahead of print). doi:10.2174/011570159X423517260330192710",
      "Abualait T, Alabbad M, Kaleem I, Imran H, Khan H, Kiyani MM, Bashir S. Autism spectrum disorder in children: early signs and therapeutic interventions. Children. 2024;11(11):1311. doi:10.3390/children11111311",
      "Shams H, Nawaz I, Bashir S, Shahzadi B, Abualait T, Khan H, Hussain SA, Kiyani MM. Evaluating the effectiveness of structured oral language therapy on expressive language in preschool children with autism spectrum disorder. Neuropsychiatric Disease and Treatment. 2025;21:2083-2093. doi:10.2147/NDT.S521917",
      "Khan H, Riaz H, Ahmed A, Kiyani MM, Jawad SM, Shah SSUD, Abualait T, Al-Hussain F, Li HT, Bashir S. CRISPR/Cas9 a genomic engineering technology for treatment in ALS mouse models. Regenerative Therapy. 2025;30:575-583. doi:10.1016/j.reth.2025.07.009",
      "Khan H, Ahmed A, Shah SSUD, Kiyani MM, Obaid S, Baig MO, Imdad K, Bashir S. Air pollution and neurovascular health in Pakistan: an emerging public health crisis in South Asia - a narrative review. Current Neurovascular Research. 2026 (online ahead of print). doi:10.2174/0115672026460820260929113419",
    ],
  },
  {
    slug: "kaleem-imdad-hussain",
    name: "Kaleem Imdad Hussain",
    initials: "KI",
    role: "Bioinformatics and computational biology",
    expertise: "Biological data integration · Computational analysis",
    bio: "Researcher specialising in bioinformatics and computational approaches to biological data.",
    biography: [
      "Role at NeuroZehn: Biological data integration, computational analysis, and support for multidisciplinary neuroscience research.",
    ],
  },
  {
    slug: "sumaiyah-obaid",
    name: "Dr. Sumaiyah Obaid, PT",
    initials: "SO",
    role: "Cardiopulmonary and neurological rehabilitation",
    affiliation:
      "Assistant Professor, Faculty of Rehabilitation & Allied Health Sciences, Riphah International University",
    expertise: "Cardiopulmonary rehabilitation · Neurorehabilitation · Outcome measurement",
    bio: "Academic and physical therapy researcher specialising in cardiopulmonary, neurological, musculoskeletal and functional rehabilitation.",
    biography: [
      "Her clinical and research work centres on evidence-based physical therapy interventions, non-invasive neuromodulation, and targeted exercise regimens aimed at reducing chronic pain, restoring postural stability, and improving quality of life across neurological and chronic care populations.",
    ],
    profile: [
      {
        heading: "Research interests and expertise",
        paragraphs: [
          "Cardiopulmonary physiotherapy and rehabilitation is her primary specialisation, spanning cardiovascular disease prevention, cardiac and pulmonary rehabilitation, exercise testing, functional capacity assessment and early mobilisation in critical care. Her work focuses on improving clinical outcomes through evidence-based exercise prescription, patient education, risk assessment and rehabilitation across the phases of cardiopulmonary care.",
          "A major component of her research is the translation and cross-cultural adaptation of standardised health assessment instruments for Urdu-speaking populations, including linguistic validation, content and construct validity, reliability, responsiveness, exploratory and confirmatory factor analysis, and the development of culturally appropriate patient-reported outcome measures.",
        ],
        items: [
          "Neurological and post-stroke rehabilitation: enhancing motor relearning, strength and postural stability in subacute and chronic stroke through structured physical therapy and adjunctive neuromodulation.",
          "Non-invasive neuromodulation and headache management: transcranial direct current stimulation (tDCS), vagal nerve stimulation (VNS) and photoneuromodulation (green light therapy) for chronic migraine and pain modulation.",
          "Musculoskeletal and myofascial pain rehabilitation: manual therapy, myofascial trigger point release, muscle energy techniques and therapeutic exercise for cervical, lumbar and upper-extremity dysfunction.",
          "Functional recovery and quality of life: exercise-based rehabilitation protocols for post-surgical recovery, such as after mastectomy, and cardiopulmonary conditioning to restore everyday independence.",
        ],
      },
      {
        heading: "Contribution to NeuroZehn",
        items: [
          "Cardiopulmonary rehabilitation, instrument development and neurorehabilitation research: collaborate on clinical studies and randomised controlled trials in cardiovascular disease prevention, cardiac and pulmonary rehabilitation, exercise testing, early mobilisation and functional recovery, and on the translation and psychometric evaluation of assessment tools guided by frameworks such as COSMIN.",
          "Clinical rehabilitation and neuromodulation research: design and run randomised controlled trials that pair structured physical rehabilitation with non-invasive brain and nerve stimulation.",
          "Accessible patient and caregiver resources: bilingual (English and Urdu) clinical guides that translate rehabilitation science into safe, practical home-exercise and pain-management strategies.",
          "Academic mentorship and evidence synthesis: mentor undergraduate and postgraduate rehabilitation students in clinical trial methodology, outcome measurement and scientific writing.",
        ],
      },
      {
        heading: "Proposed courses and research activities",
        items: [
          "Workshop / short course: Evidence-Based Physical Rehabilitation and Adjunct Neuromodulation. A practical module for physical therapists and graduate students on integrating motor relearning, balance training and non-invasive stimulation protocols into clinical practice.",
          "Clinical research initiative: Multimodal Non-Pharmacological Management of Chronic Migraine and Post-Stroke Balance Deficits. Collaborative studies evaluating combined exercise, tDCS and sensory stimulation protocols in Pakistani healthcare settings.",
          "Public and community health education: awareness sessions and educational toolkits on posture, chronic musculoskeletal pain prevention and realistic functional recovery pathways.",
        ],
      },
    ],
    publications: [
      "Nasir, R., Baig, M. O., Abualait, T., Obaid, S., Jadoon, I. J., Al-hussain, F., & Bashir, S. (2026). Effects of vagal nerve stimulation on pain frequency and intensity in chronic migraine in adults: A randomized controlled trial. Physiological Reports, 14(7), e70843. https://doi.org/10.14814/phy2.70843",
      "Mahmood, A., Baig, M. O., Obaid, S., Abualait, T., & Bashir, S. (2025). Green Light and Transcranial Direct Current Stimulation in Migraine Patients: A Preliminary Randomized Control Trial. Brain Sciences, 15(11), 1209. https://doi.org/10.3390/brainsci15111209",
      "Haleem, M. H., Baig, M. O., Abualait, T., Yoo, W. K., Obaid, S., & Bashir, S. (2025). Effects of transcranial direct current stimulation combined with motor relearning program on strength and balance in stroke patients. PeerJ, 13, e18925. https://doi.org/10.7717/peerj.18925",
      "Shakeb, S., Obaid Baig, M., Abualait, T., Obaid, S., Yoo, W. K., & Bashir, S. (2024). Effects of anodal transcranial direct current stimulation on postural stability in subacute stroke: A randomized control trial. Physiological Reports, 12(19), e70067. https://doi.org/10.14814/phy2.70067",
      "Obaid, S., et al. (2019). Effectiveness of exercise based physical therapy management protocols on shoulder function and quality of life after Modified Radical Mastectomy. Rawal Medical Journal.",
      "Obaid, S., et al. (2018). Comparison between Effectiveness of Ischemic Compression and Muscle Energy Technique in Upper Trapezius Myofascial Trigger Points. Isra Medical Journal.",
    ],
    links: [
      { label: "ORCID", href: "https://orcid.org/0000-0001-8436-1054" },
      {
        label: "Google Scholar",
        href: "https://scholar.google.com/citations?hl=en&user=44_AS74AAAAJ",
      },
    ],
  },
  {
    slug: "aneesa-zafar",
    name: "Dr. Aneesa Zafar",
    initials: "AZ",
    role: "Ageing and brain health",
    expertise: "Healthy ageing · Cognitive health · Neurodegenerative conditions",
    bio: "Researcher with an interest in ageing and age-related health processes.",
    biography: [
      "Role at NeuroZehn: Healthy ageing, cognitive health, neurodegenerative conditions, and research into age-related changes in brain function.",
    ],
  },
  {
    slug: "dieter-ruegg",
    name: "Prof. Dieter Ruegg",
    initials: "DR",
    role: "Ageing and neuroscience",
    expertise: "Ageing neuroscience · Collaborative research",
    bio: "Academic researcher with expertise in ageing-related research and neuroscience.",
    biography: [
      "Role at NeuroZehn: Ageing neuroscience, mechanisms of age-related neurological changes, and collaborative research initiatives.",
    ],
  },
  {
    slug: "ali-hamza",
    name: "Dr. Ali Hamza",
    initials: "AH",
    role: "Computer science and digital technologies",
    expertise: "Digital research infrastructure · Data management · Technology development",
    bio: "Computer science specialist contributing technical and computational expertise.",
    biography: [
      "Role at NeuroZehn: Digital research infrastructure, computational tools, data management, and technology development supporting neuroscience research.",
    ],
  },
];
