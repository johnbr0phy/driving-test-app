// Clinical vignettes supply the findings independently. The browser loads only
// these local copies. Attribution, archive URLs and image checksums are in
// tools/next100/abrcore/figures.json. MRI acquisition details are in mri-sources.txt.
export interface RadiologyImage {
  src: `/figures/abrcore/${string}`;
  label: string;
  alt: string;
  author: string;
  license: "CC0" | "Public domain";
  kind?: "Normal comparison" | "Anatomy reference" | "Supplemental view";
}

export const RADIOLOGY_IMAGES: Partial<Record<string, RadiologyImage>> = {
  "ABRCORE-BRE-003": {
    "src": "/figures/abrcore/bre-003.webp",
    "label": "Mammogram",
    "alt": "Arrow indicating a small lesion near the posterior edge of the image.",
    "author": "National Cancer Institute, photographer unknown",
    "license": "Public domain"
  },
  "ABRCORE-GIT-009": {
    "src": "/figures/abrcore/git-009.webp",
    "label": "Upper abdominal CT",
    "alt": "Axial CT showing the smooth outer contour of the liver with a coronal locator.",
    "author": "Mikael Häggström, M.D.",
    "license": "CC0",
    "kind": "Normal comparison"
  },
  "ABRCORE-INT-006": {
    "src": "/figures/abrcore/int-006.webp",
    "label": "AP pelvis",
    "alt": "Frontal radiograph showing both femoral heads and the pubic symphysis.",
    "author": "Staff at the Department of Radiology, UC San Diego Health",
    "license": "Public domain",
    "kind": "Anatomy reference"
  },
  "ABRCORE-MSK-004": {
    "src": "/figures/abrcore/msk-004.webp",
    "label": "Lateral wrist",
    "alt": "Normal alignment of the radius, lunate and capitate in profile.",
    "author": "Mikael Häggström",
    "license": "CC0",
    "kind": "Normal comparison"
  },
  "ABRCORE-MSK-005": {
    "src": "/figures/abrcore/msk-005.webp",
    "label": "Knee radiograph",
    "alt": "Small avulsed fragment at the lateral tibial rim.",
    "author": "Ellisbjohns",
    "license": "Public domain"
  },
  "ABRCORE-MSK-006": {
    "src": "/figures/abrcore/msk-006.webp",
    "label": "Frontal ankle",
    "alt": "Normal spacing between the distal tibia and fibula.",
    "author": "Mikael Häggström",
    "license": "CC0",
    "kind": "Normal comparison"
  },
  "ABRCORE-MSK-008": {
    "src": "/figures/abrcore/msk-008.webp",
    "label": "Lateral foot",
    "alt": "Lateral view showing the plantar contour of the calcaneus and the heel pad.",
    "author": "Mikael Häggström, M.D.",
    "license": "CC0",
    "kind": "Anatomy reference"
  },
  "ABRCORE-MSK-013": {
    "src": "/figures/abrcore/msk-013.webp",
    "label": "PA hand",
    "alt": "Normal cortical margins of the middle phalanges.",
    "author": "Mikael Häggström, M.D.",
    "license": "CC0",
    "kind": "Normal comparison"
  },
  "ABRCORE-MSK-015": {
    "src": "/figures/abrcore/msk-015.webp",
    "label": "Shoulder radiograph",
    "alt": "Post-reduction AP view with a humeral head defect and a glenoid rim fragment.",
    "author": "Mikael Häggström",
    "license": "CC0"
  },
  "ABRCORE-NEU-006": {
    "src": "/figures/abrcore/neu-006.webp",
    "label": "Head CT",
    "alt": "Normal axial head CT at the level of the deep gray nuclei, with sagittal locator.",
    "author": "Mikael Häggström, M.D.",
    "license": "CC0",
    "kind": "Normal comparison"
  },
  "ABRCORE-NEU-016": {
    "src": "/figures/abrcore/neu-016.webp",
    "label": "Lateral cervical spine",
    "alt": "Normal alignment of C2 and C3 on a lateral radiograph.",
    "author": "Staff at the Department of Radiology, UC San Diego Health",
    "license": "Public domain",
    "kind": "Normal comparison"
  },
  "ABRCORE-PED-011": {
    "src": "/figures/abrcore/ped-011.webp",
    "label": "Adult elbow",
    "alt": "Frontal radiograph showing normal adult radiocapitellar alignment.",
    "author": "Mikael Häggström, M.D.",
    "license": "CC0",
    "kind": "Anatomy reference"
  },
  "ABRCORE-PED-012": {
    "src": "/figures/abrcore/ped-012.webp",
    "label": "Frog-leg lateral hip",
    "alt": "Lateral view showing displacement of the femoral head relative to the neck.",
    "author": "Mikir (English Wikipedia)",
    "license": "Public domain",
    "kind": "Supplemental view"
  },
  "ABRCORE-PHY-002": {
    "src": "/figures/abrcore/phy-002.webp",
    "label": "Mammogram",
    "alt": "Craniocaudal view of the right breast with chest wall on the right side of the image.",
    "author": "National Cancer Institute, photographer unknown",
    "license": "Public domain",
    "kind": "Anatomy reference"
  },
  "ABRCORE-PHY-003": {
    "src": "/figures/abrcore/brain-1.png",
    "label": "Brain MRI",
    "alt": "Parasagittal brain image with dark fluid in the sulci.",
    "author": "dfsp-spirit",
    "license": "CC0"
  },
  "ABRCORE-PHY-015": {
    "src": "/figures/abrcore/brain-2.png",
    "label": "Brain MRI",
    "alt": "Parasagittal brain image with bright fluid in the sulci.",
    "author": "dfsp-spirit",
    "license": "CC0"
  },
  "ABRCORE-PHY-016": {
    "src": "/figures/abrcore/phy-016.webp",
    "label": "Axial CT",
    "alt": "Transverse section at the diaphragm showing a wider side-to-side than front-to-back dimension.",
    "author": "Mikael Häggström, M.D.",
    "license": "CC0",
    "kind": "Anatomy reference"
  },
  "ABRCORE-THX-005": {
    "src": "/figures/abrcore/thx-005.webp",
    "label": "Expiratory chest film",
    "alt": "Left chest port and a fine line with no vascular markings between the line and the left chest wall.",
    "author": "Mikael Häggström, M.D.",
    "license": "CC0"
  },
  "ABRCORE-THX-007": {
    "src": "/figures/abrcore/thx-007.webp",
    "label": "Chest CT",
    "alt": "Axial, coronal and sagittal images show right-sided consolidation between two fissures.",
    "author": "Mikael Häggström, M.D.",
    "license": "CC0"
  },
  "ABRCORE-THX-013": {
    "src": "/figures/abrcore/thx-013.webp",
    "label": "PA chest film",
    "alt": "Single right cardiac contour on a normal frontal chest radiograph.",
    "author": "Mikael Häggström",
    "license": "CC0",
    "kind": "Normal comparison"
  },
  "ABRCORE-ULT-004": {
    "src": "/figures/abrcore/ult-004.webp",
    "label": "Liver ultrasound",
    "alt": "Normal hepatic vessels and bright curved interface at the diaphragm.",
    "author": "Mikael Häggström",
    "license": "CC0",
    "kind": "Normal comparison"
  },
  "ABRCORE-ULT-009": {
    "src": "/figures/abrcore/ult-009.webp",
    "label": "Venous Doppler",
    "alt": "Color Doppler showing femoral vessels and a region without color flow.",
    "author": "Mikael Häggström, M.D.",
    "license": "CC0"
  }
};
