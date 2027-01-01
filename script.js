const galleryGrid = document.getElementById("galleryGrid");

const photos = [];
let currentPhoto = 0;

const photoCache = new Map();

const extensions = [
    "jpeg",
    "JPEG",
    "jpg",
    "JPG",
    "png",
    "PNG",
    "webp",
    "WEBP"
];


/* ==================================================
   DAN'S AUDI S1
   BUILD DIARY
================================================== */

const diarySections = [

    {
        title: "Collection Day",
        date: "19th July 2026",

        items: [
            {
                type: "photos",
                start: 1,
                end: 3
            }
        ]
    },


    {
        title: "Front End Respray — Road and Race",
        date: "11th August 2026",

        items: [

            {
                type: "subheading",
                title: "Condition of Front End — Pre Paint"
            },

            {
                type: "photos",
                start: 25,
                end: 28
            },

            {
                type: "subheading",
                title: "Front End Respray"
            },

            {
                type: "photos",
                start: 4,
                end: 7
            }

        ]
    },


    {
        title: "Wheel Refurb — Radar International",
        date: "19th August 2026",

        items: [

            {
                type: "subheading",
                title: "Car on Stands — Pre Wheel Refurb"
            },

            {
                type: "photos",
                start: 23,
                end: 24
            },

            {
                type: "subheading",
                title: "Wheel Refurbishment"
            },

            {
                type: "photos",
                start: 8,
                end: 15
            },

            {
                type: "youtube",
                videoId: "NTnjmzblHOc"
            },

            {
                type: "subheading",
                title: "Finished Wheels"
            },

            {
                type: "photos",
                start: 16,
                end: 17
            }

        ]
    },


    {
        title: "Quattro Front Grille & Front End PPF",
        date: "28th August 2026",

        items: [
            {
                type: "photos",
                start: 18,
                end: 22
            }
        ]
    },


    {
        title: "Porsche Fuel Filler Cap",
        date: "29th August 2026",

        items: [
            {
                type: "photos",
                start: 30,
                end: 31
            }
        ]
    },


    {
        title: "Rear Wiper Delete",
        date: "31st August 2026",

        items: [
            {
                type: "photos",
                start: 32,
                end: 37
            }
        ]
    },


    {
        title: "Eventuri Carbon Intake",
        date: "September 2026",

        items: [
            {
                type: "photos",
                start: 38,
                end: 41
            },
            {
                type: "photos",
                start: 58,
                end: 60
            }
        ]
    },


    {
        title: "Windscreen Replacement — Autoglass",
        date: "September 2026",

        items: [
            {
                type: "photos",
                start: 42,
                end: 47
            }
        ]
    },


    {
        title: "Window Tint — Tint Shop Warrington",
        date: "September 2026",

        items: [
            {
                type: "photos",
                start: 48,
                end: 53
            }
        ]
    },


    {
        title: "Full Front XPEL PPF",
        date: "September 2026",

        items: [
            {
                type: "subheading",
                title: "XPEL Paint Protection Film — Grille, Bonnet, Wings and Headlights"
            },
            {
                type: "photos",
                start: 54,
                end: 57
            }
        ]
    },


    {
        title: "Single Resonator Delete — Zaustworx",
        date: "September 2026",

        items: [
            {
                type: "photos",
                start: 61,
                end: 64
            }
        ]
    },

    {
        "title": "RacingLine Billet Aluminium Coolant & Washer Fluid Caps",
        "date": "October 2026",
        "items": [
            {
                "type": "photos",
                "start": 65,
                "end": 67
            }
        ]
    },

    {
        "title": "Wheel Alignment, H&R Lowering Springs & Forge Spacers",
        "date": "October 2026",
        "items": [
            {
                "type": "subheading",
                "title": "H&R Lowering Springs • Forge 11mm Front / 13mm Rear Spacers • Wheel Alignment"
            },
            {
                "type": "photos",
                "start": 68,
                "end": 72
            }
        ]
    },

    {
        "title": "Apple CarPlay, Ghost Immobiliser & Dashcams — Base Systems",
        "date": "October 2026",
        "items": [
            {
                "type": "subheading",
                "title": "Apple CarPlay, Ghost Immobiliser and Front & Rear Dashcams Fitted at Base Systems"
            },
            {
                "type": "photos",
                "start": 73,
                "end": 74
            }
        ]
    },

    {
        title: "TRC Front Splitter & Side Skirts",
        date: "October 2026",
        items: [
            {
                type: "subheading",
                title: "Painted Body Colour"
            },
            {
                type: "photos",
                start: 75,
                end: 77
            }
        ]
    },

    {
        title: "Diffuser — Painted Body Colour",
        date: "December 2026",
        items: [
            { type: "photos", start: 78, end: 78 }
        ]
    },

    {
        title: "Turbo Technics Intake Pipe & Turbo Elbow Replacement",
        date: "December 2026",
        items: [
            { type: "photos", start: 80, end: 80 }
        ]
    },

    {
        title: "RacingLine Turbo Muffler Delete",
        date: "December 2026",
        items: [
            { type: "photos", start: 79, end: 79 }
        ]
    },
{
    "title": "Awesome GTI — Stage 1 & Drivetrain Upgrades",
    "date": "December 2026",
    "items": [
        {
            "type": "subheading",
            "title": "RacingLine Stage 1 remap and Vibra-Technics lower engine mount"
        },
        {
            "type": "subheading",
            "title": "SACHS upgraded organic clutch and new dual-mass flywheel"
        }
    ]
},
{
    "title": "H&R Front & Rear Anti-Roll Bars",
    "date": "December 2026",
    "items": [
        {
            "type": "subheading",
            "title": "Whiteline adjustable front end links and SuperPro rear links"
        }
    ]
},
{
    "title": "Machine Polish & Ceramic Coating",
    "date": "December 2026",
    "items": [
        {
            "type": "subheading",
            "title": "Gtechniq Crystal Serum Light and EXOv5"
        },
        {
            "type": "photos",
            "start": 81,
            "end": 85
        }
    ]
},
{
    title: "Engine & Gearbox Mounts and Braided Brake Lines",
    date: "December 2026",
    items: [
        { type: "subheading", title: "Vibra-Technics Fast Road — Right-Hand Engine Mount & Left-Hand Gearbox Mount" },
        { type: "photos", start: 86, end: 87 },
        { type: "subheading", title: "HEL Performance Braided Brake Lines" },
        { type: "photos", start: 88, end: 88 }
    ]
}
];


/* ==================================================
   PHOTO NUMBER FORMAT
================================================== */

function numberName(number) {
    return String(number).padStart(3, "0");
}


/* ==================================================
   CHECK IMAGE
================================================== */

function checkImage(url) {

    return new Promise(resolve => {

        const image = new Image();

        image.onload = () => resolve(url);
        image.onerror = () => resolve(null);

        image.src = url;

    });
}


/* ==================================================
   FIND PHOTO
================================================== */

async function findPhoto(number) {

    if (photoCache.has(number)) {
        return photoCache.get(number);
    }

    const formatted = numberName(number);

    for (const extension of extensions) {

        const filename =
            `photo${formatted}.${extension}`;

        const result =
            await checkImage(filename);

        if (result) {

            photoCache.set(
                number,
                result
            );

            return result;
        }
    }

    photoCache.set(number, null);

    return null;
}


/* ==================================================
   GET ALL PHOTO NUMBERS USED BY THE DIARY
================================================== */

function getRequiredPhotoNumbers() {

    const numbers = [];

    for (const section of diarySections) {

        for (const item of section.items) {

            if (item.type === "photos") {

                for (
                    let number = item.start;
                    number <= item.end;
                    number++
                ) {

                    if (!numbers.includes(number)) {
                        numbers.push(number);
                    }

                }

            }

        }

    }

    return numbers;
}


/* ==================================================
   PRELOAD ALL PHOTOS AT THE SAME TIME
================================================== */

async function preloadDiaryPhotos() {

    const numbers =
        getRequiredPhotoNumbers();

    await Promise.all(
        numbers.map(number =>
            findPhoto(number)
        )
    );
}


/* ==================================================
   CREATE MAIN DIARY HEADING
================================================== */

function createDiaryHeading(section) {

    const heading =
        document.createElement("div");

    heading.className =
        "diary-heading";


    const title =
        document.createElement("h3");

    title.textContent =
        section.title;


    const date =
        document.createElement("p");

    date.className =
        "diary-date";

    date.textContent =
        section.date;


    heading.appendChild(title);
    heading.appendChild(date);

    return heading;
}


/* ==================================================
   CREATE DIARY SUBHEADING
================================================== */

function createSubheading(text) {

    const wrapper =
        document.createElement("div");

    wrapper.className =
        "diary-subheading";


    const title =
        document.createElement("h4");

    title.textContent =
        text;


    wrapper.appendChild(title);

    return wrapper;
}


/* ==================================================
   CREATE PHOTO GRID
================================================== */

function createPhotoGrid() {

    const grid =
        document.createElement("div");

    grid.className =
        "diary-photo-grid";

    return grid;
}


/* ==================================================
   CREATE YOUTUBE VIDEO
================================================== */

function createYouTubeVideo(videoId) {

    const videoBox =
        document.createElement("div");

    videoBox.className =
        "diary-video";


    const iframe =
        document.createElement("iframe");

    iframe.src =
        `https://www.youtube.com/embed/${videoId}`;

    iframe.title =
        "Dan's Audi S1 video";

    iframe.loading =
        "lazy";

    iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

    iframe.allowFullscreen =
        true;


    videoBox.appendChild(iframe);

    return videoBox;
}


/* ==================================================
   LOAD COMPLETE BUILD DIARY
================================================== */

async function loadDiary() {

    galleryGrid.innerHTML = "";


    /* =========================================
       PRELOAD EVERYTHING FIRST
    ========================================== */

    await preloadDiaryPhotos();


    /* =========================================
       THEN BUILD THE DIARY
    ========================================== */

    for (const section of diarySections) {

        const diarySection =
            document.createElement("section");

        diarySection.className =
            "diary-entry";


        const heading =
            createDiaryHeading(section);

        diarySection.appendChild(heading);

        galleryGrid.appendChild(diarySection);


        for (const item of section.items) {


            /* SUBHEADING */

            if (item.type === "subheading") {

                const subheading =
                    createSubheading(
                        item.title
                    );

                diarySection.appendChild(
                    subheading
                );

            }


            /* PHOTOS */

            if (item.type === "photos") {

                const previousItem =
                    section.items[section.items.indexOf(item) - 1];

                const photoGrid =
                    previousItem?.type === "photos"
                        ? diarySection.lastElementChild
                        : createPhotoGrid();

                diarySection.appendChild(
                    photoGrid
                );


                for (
                    let number = item.start;
                    number <= item.end;
                    number++
                ) {

                    const image =
                        photoCache.get(number);

                    if (image) {

                        addPhoto(
                            image,
                            number,
                            photoGrid
                        );

                    }

                }

            }


            /* YOUTUBE */

            if (item.type === "youtube") {

                const videoGrid =
                    createPhotoGrid();

                const video =
                    createYouTubeVideo(
                        item.videoId
                    );

                videoGrid.appendChild(video);

                diarySection.appendChild(
                    videoGrid
                );

            }

        }

    }

}


/* ==================================================
   ADD PHOTO TO GALLERY
================================================== */

function addPhoto(
    source,
    number,
    targetGrid
) {

    const button =
        document.createElement("button");

    button.className =
        "gallery-item";

    button.type =
        "button";


    const image =
        document.createElement("img");

    image.src =
        source;

    image.alt =
        `Dan's Audi S1 photo ${numberName(number)}`;

    image.loading =
        "lazy";

    image.decoding =
        "async";


    button.appendChild(image);


    const index =
        photos.length;


    photos.push({
        source: source,
        number: number
    });


    button.onclick =
        () => {

            openLightbox(index);

        };


    targetGrid.appendChild(button);
}


/* ==================================================
   LIGHTBOX ELEMENTS
================================================== */

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const photoCounter =
    document.getElementById("photoCounter");


/* ==================================================
   OPEN LIGHTBOX
================================================== */

function openLightbox(index) {

    currentPhoto = index;

    updateLightbox();

    lightbox.classList.add("open");

    document.body.style.overflow =
        "hidden";
}


/* ==================================================
   CLOSE LIGHTBOX
================================================== */

function closeLightbox() {

    lightbox.classList.remove("open");

    document.body.style.overflow =
        "";
}


/* ==================================================
   UPDATE LIGHTBOX
================================================== */

function updateLightbox() {

    if (photos.length === 0) {
        return;
    }


    lightboxImage.src =
        photos[currentPhoto].source;


    lightboxImage.alt =
        `Dan's Audi S1 photo ${numberName(
            photos[currentPhoto].number
        )}`;


    if (photoCounter) {

        photoCounter.textContent =
            `${currentPhoto + 1} / ${photos.length}`;

    }
}


/* ==================================================
   NEXT PHOTO
================================================== */

function nextPhoto() {

    currentPhoto =
        (currentPhoto + 1) %
        photos.length;

    updateLightbox();
}


/* ==================================================
   PREVIOUS PHOTO
================================================== */

function previousPhoto() {

    currentPhoto =
        (
            currentPhoto
            - 1
            + photos.length
        ) %
        photos.length;

    updateLightbox();
}


/* ==================================================
   LIGHTBOX CONTROLS
================================================== */

document
    .getElementById("closeLightbox")
    .onclick =
        closeLightbox;


document
    .getElementById("nextPhoto")
    .onclick =
        nextPhoto;


document
    .getElementById("previousPhoto")
    .onclick =
        previousPhoto;


lightbox.onclick =
    event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    };


document.addEventListener(
    "keydown",
    event => {

        if (
            !lightbox.classList.contains("open")
        ) {
            return;
        }


        if (event.key === "Escape") {
            closeLightbox();
        }


        if (event.key === "ArrowRight") {
            nextPhoto();
        }


        if (event.key === "ArrowLeft") {
            previousPhoto();
        }

    }
);


/* ==================================================
   START BUILD DIARY
================================================== */

loadDiary();
