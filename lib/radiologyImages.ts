// Illustrative examples. The clinical vignettes supply the findings independently.
// File pages document the public-domain releases. See tools/next100/abrcore/mri-sources.txt
// for the anonymized DICOM sources of the local images.
export interface RadiologyImage {
  src: string;
  label: string;
  alt: string;
  author: string;
  license: "CC0" | "Public domain";
  page: string;
}

export const RADIOLOGY_IMAGES: Partial<Record<string, RadiologyImage>> = {
  "ABRCORE-BRE-004": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Histopathology_of_a_radial_scar_of_the_breast.jpg",
    "label": "Breast biopsy",
    "alt": "Stained tissue section with ducts radiating from a fibrous center.",
    "author": "Mikael Häggström",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:Histopathology_of_a_radial_scar_of_the_breast.jpg"
  },
  "ABRCORE-CVS-002": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/6/60/MR_CoA_maal.png",
    "label": "Aortic MRI",
    "alt": "MR view of the thoracic aorta with focal narrowing near the arch.",
    "author": "Ekko (assumed per Wikimedia Commons)",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:MR_CoA_maal.png"
  },
  "ABRCORE-GIT-003": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/3/3a/CT_of_small_bowel_volvulus.jpg",
    "label": "Abdominal CT",
    "alt": "Small bowel loop with two adjacent points of narrowing.",
    "author": "Mikael Häggström",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:CT_of_small_bowel_volvulus.jpg"
  },
  "ABRCORE-GIT-013": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/44/CT_scan_of_an_accessory_spleen.jpg",
    "label": "Abdominal CT",
    "alt": "Coronal CT with a round soft tissue nodule near the pancreatic tail.",
    "author": "Mikael Häggström, with Hellerhoff credited on Commons",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:CT_scan_of_an_accessory_spleen.jpg"
  },
  "ABRCORE-GIT-016": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/94/Sigmoidvolvulus.jpg",
    "label": "Abdominal radiograph",
    "alt": "Markedly distended loop of colon extending up from the pelvis.",
    "author": "Mont4nha",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:Sigmoidvolvulus.jpg"
  },
  "ABRCORE-GUT-003": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/24/Endometrioma.jpg",
    "label": "Pelvic ultrasound",
    "alt": "Transvaginal view of an ovarian cyst with low-level internal echoes.",
    "author": "Mikael Häggström",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:Endometrioma.jpg"
  },
  "ABRCORE-THX-007": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/5/51/X-ray_of_lobar_pneumonia.jpg",
    "label": "Chest radiograph",
    "alt": "Airspace opacity obscuring the right heart border.",
    "author": "Mikael Häggström",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:X-ray_of_lobar_pneumonia.jpg"
  },
  "ABRCORE-THX-010": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Chest_X-ray_of_sarcoidosis_nodules.png",
    "label": "Chest radiograph",
    "alt": "Frontal view of both lungs with multiple small nodular opacities.",
    "author": "Mikael Häggström",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:Chest_X-ray_of_sarcoidosis_nodules.png"
  },
  "ABRCORE-THX-014": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/1/10/Guz_Pancoasta.jpg",
    "label": "Chest radiograph",
    "alt": "Frontal view of the chest with a right apical mass.",
    "author": "Jojo (Polish Wikipedia)",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:Guz_Pancoasta.jpg"
  },
  "ABRCORE-ULT-007": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/40/Hemorrhagic_ovarian_cyst.jpg",
    "label": "Pelvic ultrasound",
    "alt": "Ovarian lesion with fine internal strands.",
    "author": "Mikael Häggström",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:Hemorrhagic_ovarian_cyst.jpg"
  },
  "ABRCORE-ULT-009": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Ultrasonography_of_deep_vein_thrombosis_of_the_femoral_vein.jpg",
    "label": "Venous ultrasound",
    "alt": "Doppler study of the femoral vessels with absent flow in part of the view.",
    "author": "Mikael Häggström",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:Ultrasonography_of_deep_vein_thrombosis_of_the_femoral_vein.jpg"
  },
  "ABRCORE-NUC-009": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/archive/6/69/20101123074659!Brownfat_PETCT.jpg",
    "label": "FDG PET/CT",
    "alt": "FDG uptake in fat in the neck and upper chest.",
    "author": "Hg6996",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:Brownfat_PETCT.jpg"
  },
  "ABRCORE-MSK-001": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/d/dd/X-ray_of_patellar_subluxation.jpg",
    "label": "Knee radiograph",
    "alt": "Skyline view with mild lateral displacement of the patella.",
    "author": "Mikael Häggström",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:X-ray_of_patellar_subluxation.jpg"
  },
  "ABRCORE-MSK-005": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/b9/SegondFracture.JPG",
    "label": "Knee radiograph",
    "alt": "Small avulsed fragment at the lateral tibial rim.",
    "author": "Ellisbjohns",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:SegondFracture.JPG"
  },
  "ABRCORE-MSK-011": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/3/39/Chondrocalcinosis.jpg",
    "label": "Knee radiograph",
    "alt": "Linear calcification at the knee joint line.",
    "author": "Taokinesis",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:Chondrocalcinosis.jpg"
  },
  "ABRCORE-MSK-012": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Erosive_osteoarthritis_with_gull-wing_appearance.jpg",
    "label": "Hand radiograph",
    "alt": "Interphalangeal joints with central erosions.",
    "author": "Mikael Häggström",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:Erosive_osteoarthritis_with_gull-wing_appearance.jpg"
  },
  "ABRCORE-MSK-015": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/85/Shoulder_dislocation,_anteroposterior_after_reduction,_with_Bankart_and_Hill-Sachs_lesions,_without_labels.jpg",
    "label": "Shoulder radiograph",
    "alt": "Post-reduction AP view with a humeral head defect and a glenoid rim fragment.",
    "author": "Mikael Häggström",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:Shoulder_dislocation,_anteroposterior_after_reduction,_with_Bankart_and_Hill-Sachs_lesions,_without_labels.jpg"
  },
  "ABRCORE-NEU-005": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e6/WallenbergInfarct001.jpg",
    "label": "Brain MRI",
    "alt": "Axial diffusion-weighted image with a bright focus in the lateral medulla.",
    "author": "John S. To, MD",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:WallenbergInfarct001.jpg"
  },
  "ABRCORE-PED-008": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/7/7f/Necrotising_enterocolitis.jpg",
    "label": "Abdominal radiograph",
    "alt": "Abdominal film of a newborn with abnormal bowel gas.",
    "author": "Adityagupta95",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:Necrotising_enterocolitis.jpg"
  },
  "ABRCORE-PED-012": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/83/Trethowan%27s_sign_seen_in_SCFE.jpg",
    "label": "Pelvic radiograph",
    "alt": "Frontal view of the hips with abnormal alignment of the femoral head and neck.",
    "author": "Dr. Vijaya Chandar",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:Trethowan%27s_sign_seen_in_SCFE.jpg"
  },
  "ABRCORE-PHY-003": {
    "src": "/figures/abrcore/brain-1.png",
    "label": "Brain MRI",
    "alt": "Parasagittal brain image with dark fluid in the sulci.",
    "author": "dfsp-spirit",
    "license": "CC0",
    "page": "https://github.com/dfsp-spirit/sub-01/tree/165428dea0eae88536063894af68686bea686c1c"
  },
  "ABRCORE-PHY-015": {
    "src": "/figures/abrcore/brain-2.png",
    "label": "Brain MRI",
    "alt": "Parasagittal brain image with bright fluid in the sulci.",
    "author": "dfsp-spirit",
    "license": "CC0",
    "page": "https://github.com/dfsp-spirit/sub-01/tree/165428dea0eae88536063894af68686bea686c1c"
  }
};
