import type { Locale } from "@/i18n/config";
import type { ServiceSlug } from "@/lib/seo";

export type ServicePageContent = {
  slug: ServiceSlug;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  sections: { heading: string; body: string }[];
  faqs: { question: string; answer: string }[];
  cta: string;
};

const el: Record<ServiceSlug, ServicePageContent> = {
  syntirisi: {
    slug: "syntirisi",
    title: "Συντήρηση Κήπων",
    metaTitle: "Συντήρηση Κήπων | Κώστας Γάλλος",
    metaDescription:
      "Τακτική συντήρηση κήπων για καθαρό, υγιές και περιποιημένο πράσινο. Επαγγελματική κηπουρική από τον Κώστα Γάλλο με 20+ χρόνια εμπειρίας.",
    intro:
      "Η συντήρηση κήπου δεν είναι απλώς ένα κούρεμα. Είναι η συνεχής φροντίδα που κρατά τον χώρο καθαρό, υγιή και ευχάριστο όλο τον χρόνο.",
    sections: [
      {
        heading: "Τι περιλαμβάνει η συντήρηση",
        body: "Ανάλογα με τον χώρο και την εποχή, η συντήρηση μπορεί να περιλαμβάνει κοπή και περιποίηση χλόης, καθαρισμό φυτικών υπολειμμάτων, φροντίδα φυτών και δέντρων, καθώς και γενική τάξη του εξωτερικού χώρου.",
      },
      {
        heading: "Για ποιους χώρους είναι κατάλληλη",
        body: "Αναλαμβάνουμε μικρούς ιδιωτικούς κήπους, αυλές και μεγαλύτερους εξωτερικούς χώρους. Η προσέγγιση προσαρμόζεται στις πραγματικές ανάγκες του χώρου σας — όχι σε τυποποιημένα πακέτα χωρίς ουσία.",
      },
      {
        heading: "Γιατί έχει σημασία η συνέπεια",
        body: "Με τακτική φροντίδα αποφεύγονται προβλήματα που συσσωρεύονται: υπερβολική βλάστηση, ασθενή φυτά και χώροι που δύσκολα επανέρχονται. Η εμπειρία 20 ετών στην Ελβετία μεταφράζεται σε υπεύθυνη και προσεγμένη εργασία στην πράξη.",
      },
    ],
    faqs: [
      {
        question: "Πόσο συχνά χρειάζεται συντήρηση ο κήπος;",
        answer:
          "Εξαρτάται από την εποχή, το μέγεθος του χώρου και το είδος της βλάστησης. Μετά από μια πρώτη εκτίμηση, μπορούμε να προτείνουμε ρεαλιστικό ρυθμό εργασιών.",
      },
      {
        question: "Αναλαμβάνετε και μικρούς κήπους;",
        answer:
          "Ναι. Από έναν μικρό κήπο έως ένα μεγαλύτερο οικόπεδο — η εργασία προσαρμόζεται στον χώρο.",
      },
    ],
    cta: "Θέλετε τακτική συντήρηση για τον κήπο σας; Καλέστε για εκτίμηση.",
  },
  "kopi-horton": {
    slug: "kopi-horton",
    title: "Κοπή Χόρτων",
    metaTitle: "Κοπή Χόρτων & Γκαζόν | Κώστας Γάλλος",
    metaDescription:
      "Επαγγελματική κοπή χόρτων για αυλές, κήπους και επαγγελματικούς χώρους. Καθαρό αποτέλεσμα και περιποιημένο πράσινο από τον Κώστα Γάλλο.",
    intro:
      "Η κοπή χόρτων είναι η πιο ορατή εργασία φροντίδας: δίνει άμεσα εικόνα τάξης και υγείας στον εξωτερικό χώρο.",
    sections: [
      {
        heading: "Πού γίνεται κοπή χόρτων",
        body: "Αναλαμβάνουμε κοπή και περιποίηση χόρτων σε αυλές, κήπους και επαγγελματικούς εξωτερικούς χώρους, με προσοχή στα όρια, τα φυτά και τις ευαίσθητες επιφάνειες.",
      },
      {
        heading: "Τι να περιμένετε",
        body: "Καθαρή κοπή, τακτοποίηση του χώρου και αποτέλεσμα που φαίνεται και νιώθεται περιποιημένο — χωρίς βιασύνη που αφήνει μισοτελειωμένες λεπτομέρειες.",
      },
    ],
    faqs: [
      {
        question: "Κάνετε κοπή μόνο γκαζόν ή και ψηλών χόρτων;",
        answer:
          "Ανάλογα με τον χώρο, αναλαμβάνουμε κοπή και περιποίηση χόρτων σε διαφορετικές συνθήκες. Στην επικοινωνία περιγράφετε τον χώρο ώστε να γίνει σωστή εκτίμηση.",
      },
      {
        question: "Χρειάζεται να είμαι παρών την ημέρα της εργασίας;",
        answer:
          "Όχι απαραίτητα. Συντονίζουμε την επίσκεψη τηλεφωνικά και συμφωνούμε τα πρακτικά της πρόσβασης στον χώρο.",
      },
    ],
    cta: "Χρειάζεστε κοπή χόρτων; Καλέστε για άμεση επικοινωνία.",
  },
  katharismos: {
    slug: "katharismos",
    title: "Καθαρισμός Οικοπέδων",
    metaTitle: "Καθαρισμός Οικοπέδων | Κώστας Γάλλος",
    metaDescription:
      "Καθαρισμός οικοπέδων από χόρτα, ανεπιθύμητη βλάστηση και φυτικά υπολείμματα. Υπεύθυνη εργασία καθαρισμού εξωτερικών χώρων.",
    intro:
      "Ο καθαρισμός οικοπέδου επαναφέρει τον χώρο σε χρησιμοποιήσιμη και ασφαλέστερη κατάσταση, αφαιρώντας υπερβολική και ανεπιθύμητη βλάστηση.",
    sections: [
      {
        heading: "Τι αφαιρείται",
        body: "Χόρτα, ανεπιθύμητη βλάστηση και φυτικά υπολείμματα που έχουν συσσωρευτεί. Η έκταση της εργασίας καθορίζεται μετά από εκτίμηση του χώρου.",
      },
      {
        heading: "Πότε χρειάζεται καθαρισμός",
        body: "Μετά από μεγάλες περιόδους χωρίς φροντίδα, πριν από νέες εργασίες πρασίνου ή όταν ο χώρος πρέπει να επανέλθει σε καθαρή και ελεγχόμενη κατάσταση.",
      },
    ],
    faqs: [
      {
        question: "Ο καθαρισμός περιλαμβάνει και απομάκρυνση υλικών;",
        answer:
          "Η απομάκρυνση φυτικών υπολειμμάτων συζητείται κατά την εκτίμηση, ώστε να είναι ξεκάθαρο τι περιλαμβάνεται στην εργασία.",
      },
      {
        question: "Μπορεί να γίνει καθαρισμός μεγάλου οικοπέδου;",
        answer:
          "Ναι, αναλαμβάνουμε από μικρότερους χώρους έως μεγαλύτερα οικόπεδα, με προσεκτική εκτίμηση του όγκου εργασίας.",
      },
    ],
    cta: "Χρειάζεστε καθαρισμό οικοπέδου; Επικοινωνήστε για εκτίμηση.",
  },
  chlootapitas: {
    slug: "chlootapitas",
    title: "Εγκατάσταση Φυσικού Χλοοτάπητα",
    metaTitle: "Φυσικός Χλοοτάπητας / Γκαζόν | Κώστας Γάλλος",
    metaDescription:
      "Εγκατάσταση φυσικού χλοοτάπητα για όμορφο και φυσικό χώρο πρασίνου. Επαγγελματική τοποθέτηση γκαζόν από τον Κώστα Γάλλο.",
    intro:
      "Ο φυσικός χλοοτάπητας δημιουργεί ζωντανό, ευχάριστο πράσινο που αλλάζει την εικόνα και τη χρήση του εξωτερικού χώρου.",
    sections: [
      {
        heading: "Τι προσφέρει ο φυσικός χλοοτάπητας",
        body: "Φυσική εμφάνιση, δροσερή επιφάνεια και χώρο που μπορείτε πραγματικά να απολαύσετε — όταν η προετοιμασία και η εγκατάσταση γίνουν σωστά.",
      },
      {
        heading: "Η διαδικασία στην πράξη",
        body: "Αξιολογούμε τον χώρο, συζητάμε τις ανάγκες σας και προχωράμε στην εγκατάσταση με προσοχή στην προετοιμασία και στο τελικό αποτέλεσμα.",
      },
    ],
    faqs: [
      {
        question: "Πόσος χρόνος χρειάζεται για να «πιάσει» το γκαζόν;",
        answer:
          "Εξαρτάται από την εποχή, το πότισμα και τις συνθήκες του χώρου. Στην επικοινωνία εξηγούμε τι χρειάζεται μετά την εγκατάσταση.",
      },
      {
        question: "Κάνετε μόνο εγκατάσταση ή και μετέπειτα φροντίδα;",
        answer:
          "Εκτός από την εγκατάσταση, μπορούμε να αναλάβουμε και τη συνεχή συντήρηση του χώρου, ώστε το πράσινο να παραμένει σε καλή κατάσταση.",
      },
    ],
    cta: "Θέλετε φυσικό γκαζόν στον χώρο σας; Καλέστε μας.",
  },
  frondida: {
    slug: "frondida",
    title: "Φροντίδα Δέντρων & Πρασίνου",
    metaTitle: "Φροντίδα Δέντρων & Πρασίνου | Κώστας Γάλλος",
    metaDescription:
      "Φροντίδα φυτών, δέντρων και πράσινου χώρου. Επαγγελματική κηπουρική με έμφαση στην υγεία και την εμφάνιση του εξωτερικού χώρου.",
    intro:
      "Η φροντίδα δέντρων και πρασίνου κρατά τον εξωτερικό χώρο υγιή, ισορροπημένο και όμορφο — πέρα από την απλή κοπή χόρτων.",
    sections: [
      {
        heading: "Τι καλύπτει η φροντίδα",
        body: "Φροντίδα φυτών, δέντρων και γενικότερα του πράσινου χώρου, με προσοχή στις ανάγκες κάθε φυτού και στη συνολική εικόνα του κήπου.",
      },
      {
        heading: "Συνδυασμός με άλλες υπηρεσίες",
        body: "Συχνά η φροντίδα πρασίνου συνδυάζεται με συντήρηση κήπου, κοπή χόρτων ή φυτοπροστασία όταν εμφανίζονται προβλήματα υγείας στα φυτά.",
      },
    ],
    faqs: [
      {
        question: "Αναλαμβάνετε μόνο κλάδεμα ή συνολική φροντίδα;",
        answer:
          "Η φροντίδα προσαρμόζεται στον χώρο: μπορεί να αφορά συγκεκριμένα φυτά/δέντρα ή τη συνολική εικόνα του πράσινου.",
      },
      {
        question: "Τι γίνεται αν ένα δέντρο έχει ασθένεια;",
        answer:
          "Όταν υπάρχει ένδειξη ασθένειας ή άλλου προβλήματος, υπάρχει συνεργασία με γεωπόνο για την κατάλληλη αντιμετώπιση και τους απαραίτητους ψεκασμούς.",
      },
    ],
    cta: "Χρειάζεται φροντίδα το πράσινό σας; Επικοινωνήστε μαζί μας.",
  },
  fytoprostasia: {
    slug: "fytoprostasia",
    title: "Φυτοπροστασία & Ψεκασμοί",
    metaTitle: "Φυτοπροστασία & Ψεκασμοί | Κώστας Γάλλος",
    metaDescription:
      "Φυτοπροστασία και ψεκασμοί δέντρων σε συνεργασία με γεωπόνο. Αντιμετώπιση ασθενειών και προβλημάτων που επηρεάζουν φυτά και πράσινο.",
    intro:
      "Όταν το πράσινο παρουσιάζει ασθένεια ή άλλο πρόβλημα, η σωστή αντιμετώπιση χρειάζεται εξειδίκευση — όχι τυχαίους ψεκασμούς.",
    sections: [
      {
        heading: "Συνεργασία με γεωπόνο",
        body: "Σε συνεργασία με γεωπόνο αναλαμβάνονται ψεκασμοί δέντρων και αντιμετώπιση ασθενειών ή προβλημάτων που επηρεάζουν τα φυτά και το πράσινο.",
      },
      {
        heading: "Πότε χρειάζεται φυτοπροστασία",
        body: "Όταν εμφανίζονται σημάδια ασθένειας, εντομολογικά προβλήματα ή άλλες καταστάσεις που επηρεάζουν την υγεία και την εμφάνιση φυτών και δέντρων.",
      },
    ],
    faqs: [
      {
        question: "Κάνετε ψεκασμούς χωρίς γεωπόνο;",
        answer:
          "Η φυτοπροστασία και οι ψεκασμοί γίνονται σε συνεργασία με γεωπόνο, ώστε η αντιμετώπιση να είναι κατάλληλη για το πρόβλημα.",
      },
      {
        question: "Μπορεί η φυτοπροστασία να συνδυαστεί με συντήρηση;",
        answer:
          "Ναι. Συχνά η αντιμετώπιση προβλημάτων εντάσσεται σε ευρύτερη φροντίδα και συντήρηση του χώρου.",
      },
    ],
    cta: "Έχετε πρόβλημα σε φυτά ή δέντρα; Καλέστε για ενημέρωση.",
  },
};

const en: Record<ServiceSlug, ServicePageContent> = {
  syntirisi: {
    slug: "syntirisi",
    title: "Garden Maintenance",
    metaTitle: "Garden Maintenance | Kostas Gallos",
    metaDescription:
      "Regular garden maintenance for a clean, healthy outdoor space. Professional gardening by Kostas Gallos with 20+ years of experience.",
    intro:
      "Garden maintenance is more than a quick trim. It is ongoing care that keeps your outdoor space clean, healthy and enjoyable throughout the year.",
    sections: [
      {
        heading: "What maintenance can include",
        body: "Depending on the season and the space, maintenance may include lawn care, clearing plant debris, plant and tree care, and keeping outdoor areas orderly.",
      },
      {
        heading: "Spaces we care for",
        body: "From small private gardens to larger outdoor plots, the work is adapted to what your space actually needs.",
      },
      {
        heading: "Why consistency matters",
        body: "Regular care prevents overgrowth and plant stress from building up. Twenty years of professional experience in Switzerland informs careful, responsible work on every visit.",
      },
    ],
    faqs: [
      {
        question: "How often does a garden need maintenance?",
        answer:
          "It depends on the season, size and type of planting. After an initial assessment we can suggest a realistic schedule.",
      },
      {
        question: "Do you work on small gardens?",
        answer:
          "Yes — from a small garden to a larger plot, the work is sized to the space.",
      },
    ],
    cta: "Need regular garden maintenance? Call for an assessment.",
  },
  "kopi-horton": {
    slug: "kopi-horton",
    title: "Grass Cutting",
    metaTitle: "Grass Cutting & Lawn Care | Kostas Gallos",
    metaDescription:
      "Professional grass cutting for yards, gardens and commercial outdoor spaces by Kostas Gallos.",
    intro:
      "Grass cutting is the most visible care task: it immediately restores order and a well-kept look outdoors.",
    sections: [
      {
        heading: "Where we cut",
        body: "We cut and finish grass in yards, gardens and commercial outdoor areas, with care around edges, plants and sensitive surfaces.",
      },
      {
        heading: "What to expect",
        body: "A clean cut and a tidy finish — without rushing past the details that make the space look cared for.",
      },
    ],
    faqs: [
      {
        question: "Do you only cut lawns or also taller grass?",
        answer:
          "Depending on the site, we handle different grass conditions. Describe the space when you call so we can assess correctly.",
      },
      {
        question: "Do I need to be present on the day?",
        answer:
          "Not necessarily. We arrange access details by phone before the visit.",
      },
    ],
    cta: "Need grass cutting? Call for direct contact.",
  },
  katharismos: {
    slug: "katharismos",
    title: "Plot Clearing",
    metaTitle: "Plot Clearing | Kostas Gallos",
    metaDescription:
      "Clearing plots of overgrown grass, unwanted vegetation and plant debris. Careful outdoor cleanup by Kostas Gallos.",
    intro:
      "Plot clearing brings an outdoor space back to a usable, more controlled condition by removing excess and unwanted vegetation.",
    sections: [
      {
        heading: "What gets cleared",
        body: "Grass, unwanted vegetation and accumulated plant debris. The scope is defined after assessing the site.",
      },
      {
        heading: "When clearing helps",
        body: "After long periods without care, before new green work begins, or whenever the space needs to return to a clean baseline.",
      },
    ],
    faqs: [
      {
        question: "Does clearing include removing debris from the property?",
        answer:
          "Debris handling is clarified during the assessment so you know exactly what the job includes.",
      },
      {
        question: "Can you clear a large plot?",
        answer:
          "Yes. We work on smaller spaces and larger plots after carefully estimating the volume of work.",
      },
    ],
    cta: "Need a plot cleared? Get in touch for an assessment.",
  },
  chlootapitas: {
    slug: "chlootapitas",
    title: "Natural Lawn Installation",
    metaTitle: "Natural Lawn Installation | Kostas Gallos",
    metaDescription:
      "Natural turf installation for a beautiful living lawn. Professional lawn laying by Kostas Gallos.",
    intro:
      "A natural lawn creates living greenery that changes how an outdoor space looks and feels — when preparation and installation are done properly.",
    sections: [
      {
        heading: "What a natural lawn offers",
        body: "A natural look and a usable green surface you can enjoy, when the site is prepared and the turf is installed carefully.",
      },
      {
        heading: "How the process works",
        body: "We assess the space, discuss your needs and proceed with installation focused on preparation and a clean finish.",
      },
    ],
    faqs: [
      {
        question: "How long until the lawn establishes?",
        answer:
          "It depends on the season, watering and site conditions. We explain aftercare when we discuss the job.",
      },
      {
        question: "Do you only install lawns or also maintain them?",
        answer:
          "Alongside installation, we can also take on ongoing maintenance so the greenery stays in good condition.",
      },
    ],
    cta: "Want a natural lawn? Call us to discuss your space.",
  },
  frondida: {
    slug: "frondida",
    title: "Tree & Green Care",
    metaTitle: "Tree & Green Care | Kostas Gallos",
    metaDescription:
      "Care for plants, trees and outdoor greenery. Professional gardening focused on plant health and appearance.",
    intro:
      "Tree and green care keeps outdoor spaces healthy and balanced — beyond simple grass cutting.",
    sections: [
      {
        heading: "What care covers",
        body: "Care for plants, trees and green areas as a whole, with attention to each plant’s needs and the overall look of the space.",
      },
      {
        heading: "Combined with other services",
        body: "Green care often pairs with garden maintenance, grass cutting or plant protection when health issues appear.",
      },
    ],
    faqs: [
      {
        question: "Is this only pruning or broader care?",
        answer:
          "The work is adapted to the space — from specific plants or trees to overall green-area care.",
      },
      {
        question: "What if a tree shows disease?",
        answer:
          "When disease or another problem appears, we collaborate with an agronomist for the right treatment and necessary spraying.",
      },
    ],
    cta: "Does your greenery need care? Contact us.",
  },
  fytoprostasia: {
    slug: "fytoprostasia",
    title: "Plant Protection & Spraying",
    metaTitle: "Plant Protection & Spraying | Kostas Gallos",
    metaDescription:
      "Plant protection and tree spraying in collaboration with an agronomist. Treatment of plant diseases and related issues.",
    intro:
      "When greenery shows disease or another problem, the right response needs specialist input — not random spraying.",
    sections: [
      {
        heading: "Collaboration with an agronomist",
        body: "In collaboration with an agronomist, we handle tree spraying and treatment of diseases or issues affecting plants and greenery.",
      },
      {
        heading: "When protection is needed",
        body: "When plants show disease signs, pest issues or other conditions that affect health and appearance.",
      },
    ],
    faqs: [
      {
        question: "Do you spray without an agronomist?",
        answer:
          "Plant protection and spraying are carried out in collaboration with an agronomist so treatment fits the problem.",
      },
      {
        question: "Can this be combined with maintenance?",
        answer:
          "Yes. Treatment is often part of broader garden care and maintenance.",
      },
    ],
    cta: "Seeing plant or tree problems? Call for guidance.",
  },
};

const de: Record<ServiceSlug, ServicePageContent> = {
  syntirisi: {
    slug: "syntirisi",
    title: "Gartenunterhalt",
    metaTitle: "Gartenunterhalt | Kostas Gallos",
    metaDescription:
      "Regelmäßiger Gartenunterhalt für saubere, gesunde Grünflächen. Professionelle Gartenpflege von Kostas Gallos mit über 20 Jahren Erfahrung.",
    intro:
      "Gartenunterhalt ist mehr als ein schneller Schnitt. Es ist die laufende Pflege, die den Außenbereich das ganze Jahr über sauber, gesund und angenehm hält.",
    sections: [
      {
        heading: "Was der Unterhalt umfassen kann",
        body: "Je nach Jahreszeit und Fläche können Rasenschnitt, Entfernen von Pflanzenresten, Pflanzen- und Baumpflege sowie allgemeine Ordnung im Außenbereich dazugehören.",
      },
      {
        heading: "Für welche Flächen",
        body: "Von kleinen Privatgärten bis zu größeren Grundstücken — die Arbeit wird an den tatsächlichen Bedarf angepasst.",
      },
      {
        heading: "Warum Regelmäßigkeit zählt",
        body: "Regelmäßige Pflege verhindert, dass Wildwuchs und Pflanzenstress sich aufbauen. Zwanzig Jahre Berufserfahrung in der Schweiz bedeuten sorgfältige, verantwortungsvolle Arbeit vor Ort.",
      },
    ],
    faqs: [
      {
        question: "Wie oft braucht ein Garten Unterhalt?",
        answer:
          "Das hängt von Jahreszeit, Größe und Bepflanzung ab. Nach einer ersten Einschätzung schlagen wir einen realistischen Rhythmus vor.",
      },
      {
        question: "Betreuen Sie auch kleine Gärten?",
        answer:
          "Ja — vom kleinen Garten bis zum größeren Grundstück.",
      },
    ],
    cta: "Brauchen Sie regelmäßigen Gartenunterhalt? Rufen Sie für eine Einschätzung an.",
  },
  "kopi-horton": {
    slug: "kopi-horton",
    title: "Rasenschnitt",
    metaTitle: "Rasenschnitt | Kostas Gallos",
    metaDescription:
      "Professioneller Rasenschnitt für Höfe, Gärten und gewerbliche Außenbereiche von Kostas Gallos.",
    intro:
      "Rasenschnitt ist die sichtbarste Pflegearbeit: Er stellt sofort Ordnung und ein gepflegtes Bild im Außenbereich her.",
    sections: [
      {
        heading: "Wo wir schneiden",
        body: "Wir schneiden und pflegen Rasenflächen in Höfen, Gärten und gewerblichen Außenbereichen — mit Sorgfalt an Rändern, Pflanzen und empfindlichen Flächen.",
      },
      {
        heading: "Was Sie erwarten können",
        body: "Einen sauberen Schnitt und ein ordentliches Ergebnis — ohne Hast, die Details übersieht.",
      },
    ],
    faqs: [
      {
        question: "Nur Rasen oder auch hohes Gras?",
        answer:
          "Je nach Fläche übernehmen wir unterschiedliche Grasbedingungen. Beschreiben Sie den Ort beim Anruf für eine korrekte Einschätzung.",
      },
      {
        question: "Muss ich am Arbeitstag anwesend sein?",
        answer:
          "Nicht unbedingt. Den Zugang klären wir telefonisch vor dem Termin.",
      },
    ],
    cta: "Brauchen Sie einen Rasenschnitt? Rufen Sie uns an.",
  },
  katharismos: {
    slug: "katharismos",
    title: "Grundstückspflege",
    metaTitle: "Grundstückspflege & Reinigung | Kostas Gallos",
    metaDescription:
      "Reinigung von Grundstücken von Gras, unerwünschtem Bewuchs und Pflanzenresten durch Kostas Gallos.",
    intro:
      "Die Reinigung eines Grundstücks bringt den Außenbereich wieder in einen nutzbaren, kontrollierteren Zustand.",
    sections: [
      {
        heading: "Was entfernt wird",
        body: "Gras, unerwünschter Bewuchs und angesammelte Pflanzenreste. Der Umfang wird nach Besichtigung bzw. Einschätzung festgelegt.",
      },
      {
        heading: "Wann Reinigung sinnvoll ist",
        body: "Nach längerer Vernachlässigung, vor neuen Grünarbeiten oder wenn der Raum wieder eine saubere Basis braucht.",
      },
    ],
    faqs: [
      {
        question: "Gehört die Abfuhr von Material dazu?",
        answer:
          "Die Handhabung von Pflanzenresten klären wir bei der Einschätzung, damit klar ist, was zur Arbeit gehört.",
      },
      {
        question: "Auch große Grundstücke?",
        answer:
          "Ja — von kleineren Flächen bis zu größeren Grundstücken, nach sorgfältiger Einschätzung des Arbeitsumfangs.",
      },
    ],
    cta: "Brauchen Sie eine Grundstücksreinigung? Kontaktieren Sie uns.",
  },
  chlootapitas: {
    slug: "chlootapitas",
    title: "Verlegung von Naturrasen",
    metaTitle: "Naturrasen verlegen | Kostas Gallos",
    metaDescription:
      "Verlegung von Naturrasen für einen schönen, lebendigen Grünraum. Professionelle Rasenverlegung von Kostas Gallos.",
    intro:
      "Naturrasen schafft lebendiges Grün, das Aussehen und Nutzung des Außenbereichs verändert — wenn Vorbereitung und Verlegung stimmen.",
    sections: [
      {
        heading: "Was Naturrasen bietet",
        body: "Ein natürliches Bild und eine nutzbare Grünfläche, wenn der Untergrund vorbereitet und der Rasen sorgfältig verlegt wird.",
      },
      {
        heading: "So läuft der Ablauf",
        body: "Wir beurteilen die Fläche, besprechen Ihren Bedarf und führen die Verlegung mit Fokus auf Vorbereitung und sauberes Ergebnis durch.",
      },
    ],
    faqs: [
      {
        question: "Wie lange braucht der Rasen zum Anwachsen?",
        answer:
          "Das hängt von Jahreszeit, Bewässerung und Standort ab. Die Nachpflege erklären wir im Gespräch.",
      },
      {
        question: "Nur Verlegung oder auch Pflege danach?",
        answer:
          "Neben der Verlegung können wir auch den laufenden Unterhalt übernehmen.",
      },
    ],
    cta: "Möchten Sie Naturrasen? Rufen Sie uns an.",
  },
  frondida: {
    slug: "frondida",
    title: "Baumpflege & Grünflächen",
    metaTitle: "Baumpflege & Grünflächen | Kostas Gallos",
    metaDescription:
      "Pflege von Pflanzen, Bäumen und Grünflächen. Professionelle Gartenpflege mit Fokus auf Gesundheit und Erscheinungsbild.",
    intro:
      "Baumpflege und Grünflächenpflege halten Außenbereiche gesund und ausgewogen — über den Rasenschnitt hinaus.",
    sections: [
      {
        heading: "Was die Pflege umfasst",
        body: "Pflege von Pflanzen, Bäumen und Grünflächen insgesamt, mit Blick auf die Bedürfnisse jeder Pflanze und das Gesamtbild.",
      },
      {
        heading: "Kombination mit anderen Leistungen",
        body: "Oft kombiniert mit Gartenunterhalt, Rasenschnitt oder Pflanzenschutz, wenn Gesundheitsprobleme auftreten.",
      },
    ],
    faqs: [
      {
        question: "Nur Schnitt oder umfassendere Pflege?",
        answer:
          "Die Arbeit richtet sich nach dem Raum — von einzelnen Pflanzen bis zur gesamten Grünfläche.",
      },
      {
        question: "Was, wenn ein Baum krank ist?",
        answer:
          "Bei Krankheit oder anderen Problemen arbeiten wir mit einem Agronomen für die passende Behandlung und notwendige Spritzungen zusammen.",
      },
    ],
    cta: "Braucht Ihr Grün Pflege? Kontaktieren Sie uns.",
  },
  fytoprostasia: {
    slug: "fytoprostasia",
    title: "Pflanzenschutz & Spritzungen",
    metaTitle: "Pflanzenschutz & Spritzungen | Kostas Gallos",
    metaDescription:
      "Pflanzenschutz und Baumspritzungen in Zusammenarbeit mit einem Agronomen. Behandlung von Pflanzenkrankheiten und verwandten Problemen.",
    intro:
      "Wenn Grünflächen Krankheit oder ein anderes Problem zeigen, braucht es fachliche Einschätzung — keine zufälligen Spritzungen.",
    sections: [
      {
        heading: "Zusammenarbeit mit einem Agronomen",
        body: "In Zusammenarbeit mit einem Agronomen übernehmen wir Baumspritzungen und die Behandlung von Krankheiten oder Problemen an Pflanzen und Grünflächen.",
      },
      {
        heading: "Wann Pflanzenschutz nötig ist",
        body: "Wenn Krankheitszeichen, Schädlingsdruck oder andere Zustände Gesundheit und Erscheinungsbild beeinträchtigen.",
      },
    ],
    faqs: [
      {
        question: "Spritzen Sie ohne Agronomen?",
        answer:
          "Pflanzenschutz und Spritzungen erfolgen in Zusammenarbeit mit einem Agronomen, damit die Behandlung zum Problem passt.",
      },
      {
        question: "Kombinierbar mit Unterhalt?",
        answer:
          "Ja. Die Behandlung ist oft Teil einer umfassenderen Gartenpflege.",
      },
    ],
    cta: "Probleme an Pflanzen oder Bäumen? Rufen Sie an.",
  },
};

const byLocale: Record<Locale, Record<ServiceSlug, ServicePageContent>> = {
  el,
  en,
  de,
};

export function getServiceContent(
  locale: Locale,
  slug: ServiceSlug,
): ServicePageContent {
  return byLocale[locale][slug];
}

export function getAllServiceContent(locale: Locale): ServicePageContent[] {
  return Object.values(byLocale[locale]);
}
