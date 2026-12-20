# Backend Blueprint — BTS Developers Ltd.

## Section 0: Global Conventions
- **Base API Prefix:** `/api/v1` (configured via `BACKEND_URL`; all routes below are relative to this prefix).
- **Auth Guard:** Core Auth/JWT/RBAC already exists; endpoints are marked `Public` or `Admin Only (Auth Guard)`.
- **Response Envelope:** `{ "success": boolean, "message": string, "data": T, "meta"?: { "page": number, "limit": number, "total": number, "totalPages": number } }` (parsed by `parseApiResponse<T>`).
- **Pagination & Search Query Params:** `page` (int, default `1`), `limit` (int, default `10`), `searchTerm` (string, optional).
- **Bilingual Convention:** Dual-language fields use `*En` / `*Bn` suffixes (`titleEn`/`titleBn`, `descEn`/`descBn`, etc.).
- **Recommended Build Order:**
  1. **Module 1: Properties** (core catalog, galleries, floor plans, specs, landmarks)
  2. **Module 2: Leads & Site Visits** (contact/JV inquiries & property site-visit bookings)
  3. **Module 3: Careers & Applications** (job openings & CV/resume file uploads)
  4. **Module 4: Corporate Content & Team** (about profile, engineers, stats, global inspirations)

---

--- START MODULE 1: Properties ---
### Module 1: Properties

1. **Purpose:** Manage bilingual real estate projects (residential, commercial, land) with galleries, floor plans, technical specifications, and location landmarks.

2. **Database Model / Fields:**
   - **Table `properties`:**
     - `id` (UUID, PK)
     - `slug` (string, unique, required — e.g. `"bts-home-garden"`)
     - `category` (enum: `residential | commercial | land`, required)
     - `status` (enum: `ongoing | upcoming | ready`, required)
     - `image` (string URL, required — cover image)
     - `titleEn` (string, required), `titleBn` (string, required)
     - `locationEn` (string, required), `locationBn` (string, required)
     - `storiesEn` (string, required), `storiesBn` (string, required)
     - `unitSizeEn` (string, required), `unitSizeBn` (string, required)
     - `specsEn` (string[], required), `specsBn` (string[], required)
     - `summaryEn` (text, required), `summaryBn` (text, required)
     - `floorHighlightsEn` (string[], required), `floorHighlightsBn` (string[], required)
     - `seismicStandardEn` (string, required), `seismicStandardBn` (string, required)
     - `amenitiesEn` (string[], required), `amenitiesBn` (string[], required)
     - `descriptionEn` (text, required), `descriptionBn` (text, required)
     - `landAreaEn` (string, required), `landAreaBn` (string, required)
     - `buildingHeightEn` (string, required), `buildingHeightBn` (string, required)
     - `totalUnitsEn` (string, required), `totalUnitsBn` (string, required)
     - `apartmentSizeEn` (string, required), `apartmentSizeBn` (string, required)
     - `handoverDateEn` (string, required), `handoverDateBn` (string, required)
     - `facingEn` (string, required), `facingBn` (string, required)
     - `addressEn` (string, required), `addressBn` (string, required)
     - `lat` (float/decimal, required), `lng` (float/decimal, required)
     - `googleMapsEmbedUrl` (string, optional — auto-derived from `lat`/`lng` if omitted)
     - `googleMapsDirectUrl` (string, optional — auto-derived from `lat`/`lng` if omitted)
     - `isFeatured` (boolean, default `false`), `sortOrder` (int, default `0`)
     - `createdAt` (timestamp), `updatedAt` (timestamp)
   - **Table `property_gallery_images`** (Relation: `propertyId` -> `properties.id`, `ON DELETE CASCADE`):
     - `id` (UUID, PK), `propertyId` (UUID, FK, required)
     - `type` (enum: `exterior | interior`, required)
     - `url` (string, required)
     - `captionEn` (string, required), `captionBn` (string, required)
     - `sortOrder` (int, default `0`)
   - **Table `property_floor_plans`** (Relation: `propertyId` -> `properties.id`, `ON DELETE CASCADE`):
     - `id` (UUID, PK), `propertyId` (UUID, FK, required)
     - `labelEn` (string, required), `labelBn` (string, required)
     - `sizeSqFt` (string, required), `sizeSqFtBn` (string, required)
     - `bedrooms` (string, required), `bedroomsBn` (string, required)
     - `bathrooms` (string, required), `bathroomsBn` (string, required)
     - `balconies` (string, required), `balconiesBn` (string, required)
     - `image` (string URL, required)
     - `highlightsEn` (string[], required), `highlightsBn` (string[], required)
     - `sortOrder` (int, default `0`)
   - **Table `property_specifications`** (Relation: `propertyId` -> `properties.id`, `ON DELETE CASCADE`):
     - `id` (UUID, PK), `propertyId` (UUID, FK, required)
     - `categoryKey` (enum: `structureSafety | interiorFinish | elevatorsUtilities | securityLifestyle`, required)
     - `categoryTitleEn` (string, required), `categoryTitleBn` (string, required)
     - `labelEn` (string, required), `labelBn` (string, required)
     - `detailEn` (string, required), `detailBn` (string, required)
     - `sortOrder` (int, default `0`)
   - **Table `property_landmarks`** (Relation: `propertyId` -> `properties.id`, `ON DELETE CASCADE`):
     - `id` (UUID, PK), `propertyId` (UUID, FK, required)
     - `nameEn` (string, required), `nameBn` (string, required)
     - `distanceEn` (string, required), `distanceBn` (string, required)
     - `sortOrder` (int, default `0`)

3. **API Endpoints Table:**
| Method | Route | Access | Query Params | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/properties` | `Public` | `page`, `limit`, `status`, `category`, `searchTerm`, `isFeatured` | List properties with filters & portfolio counts |
| `GET` | `/properties/:slugOrId` | `Public` | — | Get full property details, gallery, floor plans, specs, landmarks |
| `POST` | `/properties` | `Admin Only (Auth Guard)` | — | Create a new property (with nested details or JSON) |
| `PATCH` | `/properties/:id` | `Admin Only (Auth Guard)` | — | Update property details & nested items |
| `DELETE` | `/properties/:id` | `Admin Only (Auth Guard)` | — | Delete property & cascade sub-records |
| `POST` | `/properties/upload-media` | `Admin Only (Auth Guard)` | — | Upload cover, gallery, or floor plan image |

4. **Request DTOs & Validation Rules:**
   - **`CreatePropertyDto` / `UpdatePropertyDto` (partial for PATCH):**
     - `slug`: string, required, lowercase kebab-case (`/^[a-z0-9-]+$/`), unique
     - `category`: enum(`residential`, `commercial`, `land`), required
     - `status`: enum(`ongoing`, `upcoming`, `ready`), required
     - `image`: valid URL/path string, required
     - All `*En` / `*Bn` string fields: non-empty string, trimmed
     - `specsEn`, `specsBn`, `floorHighlightsEn`, `floorHighlightsBn`, `amenitiesEn`, `amenitiesBn`: `string[]`, min 1 item
     - `lat`: number (`-90` to `90`), `lng`: number (`-180` to `180`)
     - `gallery`: `{ exterior: GalleryItemDto[], interior: GalleryItemDto[] }`
     - `floorPlans`: `FloorPlanDto[]` (`labelEn/Bn`, `sizeSqFt/Bn`, `bedrooms/Bn`, `bathrooms/Bn`, `balconies/Bn`, `image`, `highlightsEn/Bn`)
     - `specifications`: `SpecificationItemDto[]` (`categoryKey`, `categoryTitleEn/Bn`, `labelEn/Bn`, `detailEn/Bn`)
     - `nearbyLandmarks`: `LandmarkDto[]` (`nameEn/Bn`, `distanceEn/Bn`)
   - **File Upload (`POST /properties/upload-media`, `multipart/form-data`):**
     - Field: `file` (required)
     - Allowed MIME: `image/jpeg`, `image/png`, `image/webp`
     - Max Size: `5MB`

5. **Expected Response Shape (`GET /properties/:slugOrId`):**
```json
{
  "success": true,
  "message": "Property fetched successfully",
  "data": {
    "id": "bts-home-garden",
    "slug": "bts-home-garden",
    "category": "residential",
    "status": "ongoing",
    "image": "https://cdn.example.com/home-garden.jpg",
    "titleEn": "Home Garden",
    "titleBn": "হোম গার্ডেন",
    "locationEn": "Feni Sadar Hospital Mor, Feni",
    "locationBn": "ফেনী সদর হসপিটাল মোড়, ফেনী",
    "storiesEn": "Modern Residential Building",
    "storiesBn": "আধুনিক আবাসিক ভবন",
    "unitSizeEn": "Modern Family Apartments",
    "unitSizeBn": "আধুনিক পারিবারিক ফ্ল্যাট",
    "specsEn": ["Superior Materials", "Clear Documentation"],
    "specsBn": ["উন্নত নির্মাণসামগ্রী", "স্বচ্ছ কাগজপত্র"],
    "summaryEn": "...",
    "summaryBn": "...",
    "floorHighlightsEn": ["..."],
    "floorHighlightsBn": ["..."],
    "seismicStandardEn": "BNBC Compliant Structure",
    "seismicStandardBn": "বিএনবিসি মানদণ্ড অনুসরণকৃত",
    "amenitiesEn": ["24/7 Security", "Dedicated Car Parking"],
    "amenitiesBn": ["২৪/৭ নিরাপত্তা", "গাড়ি পার্কিং"],
    "overview": {
      "descriptionEn": "...", "descriptionBn": "...",
      "status": "Ongoing",
      "landAreaEn": "Prime Residential Plot", "landAreaBn": "প্রাইম আবাসিক প্লট",
      "buildingHeightEn": "Modern Multi-Story", "buildingHeightBn": "আধুনিক বহুতল ভবন",
      "totalUnitsEn": "Modern Family Apartments", "totalUnitsBn": "আধুনিক পারিবারিক ফ্ল্যাট",
      "apartmentSizeEn": "Spacious Family Layouts", "apartmentSizeBn": "প্রশস্ত পারিবারিক ফ্লোরপ্ল্যান",
      "handoverDateEn": "On-Time Scheduled Handover", "handoverDateBn": "নির্ধারিত সময়ে হস্তান্তর",
      "facingEn": "Well-Ventilated Orientation", "facingBn": "পর্যাপ্ত আলো-বাতাসযুক্ত"
    },
    "gallery": {
      "exterior": [{ "url": "...", "captionEn": "...", "captionBn": "..." }],
      "interior": [{ "url": "...", "captionEn": "...", "captionBn": "..." }]
    },
    "floorPlans": [
      {
        "id": "type-a", "labelEn": "Type A", "labelBn": "টাইপ এ",
        "sizeSqFt": "1,450 Sq. Ft.", "sizeSqFtBn": "১,৪৫০ বর্গফুট",
        "bedrooms": "3 Beds", "bedroomsBn": "৩ বেড",
        "bathrooms": "3 Baths", "bathroomsBn": "৩ বাথ",
        "balconies": "2 Balconies", "balconiesBn": "২ বারান্দা",
        "image": "...",
        "highlightsEn": ["..."], "highlightsBn": ["..."]
      }
    ],
    "specifications": [
      {
        "key": "structureSafety",
        "titleEn": "Structure & Safety", "titleBn": "কাঠামো ও নিরাপত্তা",
        "items": [{ "labelEn": "...", "labelBn": "...", "detailEn": "...", "detailBn": "..." }]
      }
    ],
    "location": {
      "addressEn": "...", "addressBn": "...",
      "lat": 23.0159, "lng": 91.3976,
      "googleMapsEmbedUrl": "...", "googleMapsDirectUrl": "...",
      "nearbyLandmarks": [{ "nameEn": "...", "nameBn": "...", "distanceEn": "2 min", "distanceBn": "২ মিনিট" }]
    }
  }
}
```
--- END MODULE 1 ---










--- START MODULE 2: Leads & Site Visits ---




### Module 2: Leads & Site Visits

1. **Purpose:** Persist public contact/JV inquiries and property-specific site visit bookings for CRM follow-up.

2. **Database Model / Fields:**
   - **Table `inquiries`:**
     - `id` (UUID, PK)
     - `inquiryType` (enum: `buy | jv | commercial | general`, required, default `buy`)
     - `name` (string, required)
     - `phone` (string, required)
     - `email` (string, optional)
     - `message` (text, optional)
     - `status` (enum: `new | contacted | qualified | closed`, default `new`)
     - `adminNotes` (text, optional)
     - `createdAt` (timestamp), `updatedAt` (timestamp)
   - **Table `site_visits`:**
     - `id` (UUID, PK)
     - `propertyId` (UUID or slug string, optional FK -> `properties.id`)
     - `propertyTitle` (string, required)
     - `name` (string, required)
     - `phone` (string, required)
     - `visitDate` (date string `YYYY-MM-DD`, optional)
     - `message` (text, optional)
     - `status` (enum: `pending | confirmed | completed | cancelled`, default `pending`)
     - `adminNotes` (text, optional)
     - `createdAt` (timestamp), `updatedAt` (timestamp)

3. **API Endpoints Table:**
| Method | Route | Access | Query Params | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/inquiries` | `Public` | — | Submit contact / JV / commercial inquiry |
| `GET` | `/inquiries` | `Admin Only (Auth Guard)` | `page`, `limit`, `inquiryType`, `status`, `searchTerm` | List & filter inquiries |
| `PATCH` | `/inquiries/:id` | `Admin Only (Auth Guard)` | — | Update inquiry `status` or `adminNotes` |
| `DELETE` | `/inquiries/:id` | `Admin Only (Auth Guard)` | — | Delete inquiry |
| `POST` | `/site-visits` | `Public` | — | Book a private site visit for a property |
| `GET` | `/site-visits` | `Admin Only (Auth Guard)` | `page`, `limit`, `propertyId`, `status`, `searchTerm` | List & filter site visit bookings |
| `PATCH` | `/site-visits/:id` | `Admin Only (Auth Guard)` | — | Update booking `status` or `adminNotes` |
| `DELETE` | `/site-visits/:id` | `Admin Only (Auth Guard)` | — | Delete site visit booking |

4. **Request DTOs & Validation Rules:**
   - **`CreateInquiryDto`:**
     - `inquiryType`: enum(`buy`, `jv`, `commercial`, `general`), required
     - `name`: string, required, min 2 chars, max 120 chars
     - `phone`: string, required, matches `/^[+\d\s()-]{8,20}$/`
     - `email`: string, optional, valid email format if provided
     - `message`: string, optional, max 2000 chars
   - **`CreateSiteVisitDto`:**
     - `propertyId`: string, optional
     - `propertyTitle`: string, required, max 200 chars
     - `name`: string, required, min 2 chars, max 120 chars
     - `phone`: string, required, matches `/^[+\d\s()-]{8,20}$/`
     - `visitDate`: ISO date string (`YYYY-MM-DD`), optional
     - `message`: string, optional, max 1000 chars
   - **`UpdateLeadStatusDto` (for both `PATCH` endpoints):**
     - `status`: valid enum value, optional
     - `adminNotes`: string, optional, max 2000 chars

5. **Expected Response Shape:**
```json
{
  "success": true,
  "message": "Site visit request received",
  "data": {
    "id": "uuid-visit-1",
    "propertyId": "bts-home-garden",
    "propertyTitle": "Home Garden",
    "name": "Tanvir Ahmed",
    "phone": "+880 1711-000000",
    "visitDate": "2026-12-28",
    "message": "Interested in 3-bed unit",
    "status": "pending",
    "createdAt": "2026-12-21T01:00:00.000Z"
  }
}
```
--- END MODULE 2 ---

--- START MODULE 3: Careers & Applications ---
### Module 3: Careers & Applications

1. **Purpose:** Manage bilingual job openings by department and handle candidate applications with CV/resume uploads.

2. **Database Model / Fields:**
   - **Table `job_openings`:**
     - `id` (UUID, PK)
     - `slug` (string, unique, required — e.g. `"site-civil-engineer"`)
     - `department` (enum: `engineering | architecture | sales-marketing | operations`, required)
     - `departmentLabelEn` (string, required), `departmentLabelBn` (string, required)
     - `titleEn` (string, required), `titleBn` (string, required)
     - `employmentTypeEn` (string, required), `employmentTypeBn` (string, required)
     - `locationEn` (string, required), `locationBn` (string, required)
     - `experienceEn` (string, required), `experienceBn` (string, required)
     - `summaryEn` (text, required), `summaryBn` (text, required)
     - `responsibilitiesEn` (string[], required), `responsibilitiesBn` (string[], required)
     - `requirementsEn` (string[], required), `requirementsBn` (string[], required)
     - `isActive` (boolean, default `true`)
     - `createdAt` (timestamp), `updatedAt` (timestamp)
   - **Table `job_applications`:**
     - `id` (UUID, PK)
     - `jobOpeningId` (UUID, nullable FK -> `job_openings.id`, `ON DELETE SET NULL`)
     - `fullName` (string, required)
     - `phone` (string, required)
     - `email` (string, required)
     - `position` (string, required — job title or `"General Application"`)
     - `experienceYears` (string, required)
     - `portfolioUrl` (string, optional)
     - `coverNote` (text, optional)
     - `cvUrl` (string, required)
     - `cvOriginalName` (string, required)
     - `status` (enum: `submitted | shortlisted | interviewed | rejected | hired`, default `submitted`)
     - `createdAt` (timestamp), `updatedAt` (timestamp)

3. **API Endpoints Table:**
| Method | Route | Access | Query Params | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/careers/jobs` | `Public` | `department`, `isActive` | List active job openings (filterable by department) |
| `POST` | `/careers/jobs` | `Admin Only (Auth Guard)` | — | Create a new job opening |
| `PATCH` | `/careers/jobs/:id` | `Admin Only (Auth Guard)` | — | Update or toggle `isActive` on a job opening |
| `DELETE` | `/careers/jobs/:id` | `Admin Only (Auth Guard)` | — | Delete a job opening |
| `POST` | `/careers/apply` | `Public` | — | Submit job application (`multipart/form-data` with CV) |
| `GET` | `/careers/applications` | `Admin Only (Auth Guard)` | `page`, `limit`, `status`, `position`, `searchTerm` | List & filter candidate applications |
| `PATCH` | `/careers/applications/:id` | `Admin Only (Auth Guard)` | — | Update application `status` |
| `DELETE` | `/careers/applications/:id` | `Admin Only (Auth Guard)` | — | Delete application & stored CV file |

4. **Request DTOs & Validation Rules:**
   - **`CreateJobOpeningDto`:**
     - `slug`: string, required, unique
     - `department`: enum(`engineering`, `architecture`, `sales-marketing`, `operations`), required
     - All `*En` / `*Bn` strings and string arrays: required, non-empty
     - `isActive`: boolean, optional (default `true`)
   - **`SubmitApplicationDto` (`multipart/form-data`):**
     - `jobOpeningId`: UUID, optional
     - `fullName`: string, required, min 2 chars
     - `phone`: string, required, matches `/^[+\d\s()-]{8,20}$/`
     - `email`: string, required, valid email
     - `position`: string, required (job title or `"General Application"`)
     - `experienceYears`: string, required
     - `portfolioUrl`: valid URL (`https://...`), optional
     - `coverNote`: string, optional, max 2000 chars
     - **File field `cv`:** required; Allowed extensions/MIME: `.pdf` (`application/pdf`), `.doc` (`application/msword`), `.docx` (`application/vnd.openxmlformats-officedocument.wordprocessingml.document`); Max Size: `5MB` (`5 * 1024 * 1024` bytes)

5. **Expected Response Shape (`GET /careers/jobs`):**
```json
{
  "success": true,
  "message": "Job openings retrieved",
  "data": [
    {
      "id": "site-civil-engineer",
      "department": "engineering",
      "departmentLabelEn": "Engineering",
      "departmentLabelBn": "ইঞ্জিনিয়ারিং",
      "titleEn": "Site Civil Engineer",
      "titleBn": "সাইট সিভিল ইঞ্জিনিয়ার",
      "employmentTypeEn": "Full-time",
      "employmentTypeBn": "ফুল-টাইম",
      "locationEn": "Feni, Bangladesh",
      "locationBn": "ফেনী, বাংলাদেশ",
      "experienceEn": "2–4 Years Exp",
      "experienceBn": "২–৪ বছরের অভিজ্ঞতা",
      "summaryEn": "...",
      "summaryBn": "...",
      "responsibilitiesEn": ["..."],
      "responsibilitiesBn": ["..."],
      "requirementsEn": ["..."],
      "requirementsBn": ["..."],
      "isActive": true
    }
  ]
}
```
--- END MODULE 3 ---

--- START MODULE 4: Corporate Content & Team ---
### Module 4: Corporate Content & Team

1. **Purpose:** Serve and manage bilingual company About data (owner profile, engineers, stats, values) and Global Architectural Inspirations.

2. **Database Model / Fields:**
   - **Table `corporate_profiles`** (singleton or keyed config for About page):
     - `id` (UUID, PK)
     - `ownerNameEn` (string, required), `ownerNameBn` (string, required)
     - `ownerRoleEn` (string, required), `ownerRoleBn` (string, required)
     - `ownerImage` (string URL, required)
     - `ownerQuoteEn` (text, required), `ownerQuoteBn` (text, required)
     - `ownerBioEn` (text, required), `ownerBioBn` (text, required)
     - `missionTitleEn` (string, required), `missionTitleBn` (string, required)
     - `missionTextEn` (text, required), `missionTextBn` (text, required)
     - `visionTitleEn` (string, required), `visionTitleBn` (string, required)
     - `visionTextEn` (text, required), `visionTextBn` (text, required)
     - `stats` (JSONB array of `{ valueEn, valueBn, labelEn, labelBn }`)
     - `coreValues` (JSONB array of `{ titleEn, titleBn, descEn, descBn }`)
     - `qualityStandards` (JSONB array of `{ titleEn, titleBn, descEn, descBn }`)
     - `updatedAt` (timestamp)
   - **Table `team_engineers`:**
     - `id` (UUID, PK)
     - `nameEn` (string, required), `nameBn` (string, required)
     - `roleEn` (string, required), `roleBn` (string, required)
     - `qualificationEn` (string, required), `qualificationBn` (string, required)
     - `image` (string URL, required)
     - `sortOrder` (int, default `0`), `isActive` (boolean, default `true`)
   - **Table `global_inspirations`:**
     - `id` (UUID, PK)
     - `slug` (string, unique, required — e.g. `"burj-khalifa"`)
     - `nameEn` (string, required), `nameBn` (string, required)
     - `cityEn` (string, required), `cityBn` (string, required)
     - `heightOrTagEn` (string, required), `heightOrTagBn` (string, required)
     - `image` (string URL, required)
     - `inspirationEn` (text, required), `inspirationBn` (text, required)
     - `takeawayTitleEn` (string, required), `takeawayTitleBn` (string, required)
     - `takeawayDescEn` (text, required), `takeawayDescBn` (text, required)
     - `engineeringTagEn` (string, required), `engineeringTagBn` (string, required)
     - `sortOrder` (int, default `0`)

3. **API Endpoints Table:**
| Method | Route | Access | Query Params | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/content/about` | `Public` | — | Fetch corporate profile, owner, stats, values, and engineers |
| `PUT` | `/content/about` | `Admin Only (Auth Guard)` | — | Update corporate profile, owner, mission/vision, stats, values |
| `POST` | `/content/engineers` | `Admin Only (Auth Guard)` | — | Add engineering team member |
| `PATCH` | `/content/engineers/:id` | `Admin Only (Auth Guard)` | — | Update engineering team member |
| `DELETE` | `/content/engineers/:id` | `Admin Only (Auth Guard)` | — | Remove engineering team member |
| `GET` | `/content/inspirations` | `Public` | — | List global architectural inspirations |
| `POST` | `/content/inspirations` | `Admin Only (Auth Guard)` | — | Create global inspiration benchmark |
| `PATCH` | `/content/inspirations/:id` | `Admin Only (Auth Guard)` | — | Update global inspiration benchmark |
| `DELETE` | `/content/inspirations/:id` | `Admin Only (Auth Guard)` | — | Delete global inspiration benchmark |

4. **Request DTOs & Validation Rules:**
   - **`UpdateAboutDto`:**
     - `owner`: `{ nameEn, nameBn, roleEn, roleBn, image, quoteEn, quoteBn, bioEn, bioBn }` (all required strings)
     - `mission` / `vision`: `{ titleEn, titleBn, textEn, textBn }`
     - `stats`: array of `{ valueEn, valueBn, labelEn, labelBn }`
     - `coreValues` / `qualityStandards`: array of `{ titleEn, titleBn, descEn, descBn }`
   - **`CreateEngineerDto`:** `nameEn`, `nameBn`, `roleEn`, `roleBn`, `qualificationEn`, `qualificationBn`, `image` (required), `sortOrder` (int, optional)
   - **`CreateInspirationDto`:** `slug` (unique), `nameEn/Bn`, `cityEn/Bn`, `heightOrTagEn/Bn`, `image`, `inspirationEn/Bn`, `takeawayTitleEn/Bn`, `takeawayDescEn/Bn`, `engineeringTagEn/Bn` (all required)
   - **Image uploads** (if uploaded via media endpoint): `image/jpeg`, `image/png`, `image/webp`, max `5MB`.

5. **Expected Response Shape (`GET /content/about`):**
```json
{
  "success": true,
  "message": "About content retrieved",
  "data": {
    "owner": {
      "nameEn": "Engr. ...", "nameBn": "ইঞ্জি. ...",
      "roleEn": "Managing Director", "roleBn": "ব্যবস্থাপনা পরিচালক",
      "image": "https://cdn.example.com/owner.jpg",
      "quoteEn": "...", "quoteBn": "...",
      "bioEn": "...", "bioBn": "..."
    },
    "stats": [{ "valueEn": "19+", "valueBn": "১৯+", "labelEn": "Years Experience", "labelBn": "বছরের অভিজ্ঞতা" }],
    "mission": { "titleEn": "...", "titleBn": "...", "textEn": "...", "textBn": "..." },
    "vision": { "titleEn": "...", "titleBn": "...", "textEn": "...", "textBn": "..." },
    "coreValues": [{ "titleEn": "...", "titleBn": "...", "descEn": "...", "descBn": "..." }],
    "qualityStandards": [{ "titleEn": "...", "titleBn": "...", "descEn": "...", "descBn": "..." }],
    "engineers": [
      {
        "id": "uuid-eng-1",
        "nameEn": "...", "nameBn": "...",
        "roleEn": "...", "roleBn": "...",
        "qualificationEn": "...", "qualificationBn": "...",
        "image": "https://cdn.example.com/eng1.jpg"
      }
    ]
  }
}
```
--- END MODULE 4 ---
