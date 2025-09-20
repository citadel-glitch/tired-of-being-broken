
import type { TrackerData } from './types';

export const TRACKER_DATA: TrackerData = {
  impactStatement: `My name is Tegan Lee. I am a protective mother to four neurodivergent children. I have formal diagnoses of Complex PTSD, ADHD, and Autism. For years, I have been subjected to a relentless campaign of post-separation abuse by my ex-partner, Sean Wrightson, which has included the use of the legal system to harass and control me, and false allegations designed to portray me as an unstable drug addict.\n\nI have navigated this while fighting for support from multiple government agencies that have failed my family, leaving us in a state of perpetual crisis. I have been without legal representation, without a support worker, and have endured periods of homelessness.\n\nThe immense and sustained pressure of this fight has now caused a catastrophic breakdown in my physical and neurological health. My body has reached its limit. I can no longer reliably type, write, or even eat. I am experiencing uncontrollable tremors, severe memory loss, and a loss of bodily control. This is not a mental failing; it is a physiological trauma response to an unbearable load.\n\nMy children, Bowyn and Hayden, have witnessed my health decline as a direct result of the systemic and personal abuse I have endured. They are scared. I am scared. The statement that I have 'no proof' is false. My proof is in the medical diagnoses, the police statements, the court documents, and the physical breakdown of my body under a weight no one should have to bear alone.`,
  criticalContext: [
    { title: "Legal Emergency", content: "Currently unrepresented, facing a 91-page affidavit with a court hearing on September 11, 2025." },
    { title: "Sole Carer Under Extreme Duress", content: "Full-time, unsupported carer for two neurodivergent children (Hayden and Bowyn) while experiencing a severe health crisis." },
    { title: "Forced Parental Alienation", content: "Unlawfully separated from two children (Harry and Athena) since July 21, 2025, causing profound emotional trauma to both mother and children." },
    { title: "Compounding Traumas", content: "Son Hayden's life-threatening accident (June 27, 2025). User's own near-death experience (October 2024)." },
    { title: "Systemic Failure", content: "Actively fighting for basic support from Child Safety, QPS, Dept. of Education, and QLD Health, as documented in Victims' Commissioner complaints (S1590, S1599, S1600, S1601)." },
  ],
  healthCrisis: {
    diagnoses: "cPTSD, ADHD, ASD (as per Dr. Ricky Hang's report, 28/01/2025).",
    symptoms: [
      "Functional Neurological Disorder (FND) Symptoms: Uncontrollable tremors/shakes, loss of motor control (inability to write/type), and sensory disturbances. This is the brain's 'software' crashing under stress.",
      "Cognitive Impairment: Significant memory loss (dissociative amnesia), brain fog, and inability to process complex information.",
      "Somatic Symptoms: Inability to eat, chronic pain, and extreme fatigue."
    ]
  },
  legalPlan: {
    fileNumber: "BRC6145/2025",
    hearingDate: "11 September 2025 (Confirm time and location with court registry).",
    actions: [
      { 
        id: 1,
        title: "Secure Legal Representation (Emergency)", 
        contacts: ["Women's Legal Service QLD - (07) 3392 0644", "Legal Aid Queensland - 1300 651 188"], 
        script: "I am the respondent in an urgent family court matter, file number BRC6145/2025. The hearing is on September 11th. I have just received a 91-page affidavit. I am unrepresented. I am the sole carer for two children and I am experiencing a severe health crisis, including functional neurological symptoms, as a direct result of the abuse in this case. I need immediate help.",
        completed: false,
      }
    ]
  },
  evidence: [
    { id: 1, type: "LEGAL", date: "27/08/2025", doc: "Sealed AIP.pdf / Sealed Affidavit - AIP.pdf", relevance: "Evidence of the legal abuse and false allegations you are currently fighting." },
    { id: 2, type: "MEDICAL", date: "28/01/2025", doc: "tegan ADHD report.pdf", relevance: "Formal diagnosis of cPTSD, ADHD, ASD. This proves your disability and contradicts claims of instability." },
    { id: 3, type: "POLICE", date: "24/01/2025", doc: "Tegan Lee QPS Statement.pdf", relevance: "Official police statement detailing DVO breaches and withholding of children." },
    { id: 4, type: "POLICE", date: "13/06/2025", doc: "Statement.pdf", relevance: "Official police statement detailing electronic monitoring, a breach of the DVO." },
    { id: 5, type: "SYSTEMIC", date: "03/06/2025", doc: "vc.pdf", relevance: "Formal complaints lodged against four government agencies, proving systemic failure." },
    { id: 6, type: "PERSONAL", date: "28/06/2025", doc: "sent to sasha.pdf", relevance: "Your letter to your MP, a contemporaneous record of your deteriorating state and lack of support." },
  ]
};