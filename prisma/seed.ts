import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const mangas = [
    {
      title: "Миний Хардаг Цорын Ганц Хүн",
      description: "Хачирхалтай, тэсвэшгүй чадвараараа мэдэгддэг нэгэн эрийн сургуулийн амьдрал.",
      coverImage: "https://placehold.co/400x560/e91e8c/ffffff?text=MHC",
      genres: "Drama,School Life,Comedy",
      status: "ongoing",
      rating: 9.0,
      views: 15230,
      featured: true,
    },
    {
      title: "Цагаан Дахь Ганцаардсан",
      description: "Хорон санаатны амьд гарах зам эрж яваа баатрын түүх.",
      coverImage: "https://placehold.co/400x560/1a1a2e/ffffff?text=CDG",
      genres: "Action,Mystery",
      status: "ongoing",
      rating: 8.7,
      views: 9820,
      featured: true,
    },
    {
      title: "Ахлах Анги",
      description: "Чинжооны хамгийн том байгууллагад элссэн залуу.",
      coverImage: "https://placehold.co/400x560/8b0000/ffffff?text=Ahlah+Angi",
      genres: "Action,School Life",
      status: "completed",
      rating: 9.4,
      views: 20120,
      featured: false,
    },
    {
      title: "Хайнд Жампер",
      description: "Аберрант нартай тэмцэх ганц эрлийн түүх.",
      coverImage: "https://placehold.co/400x560/c0392b/ffffff?text=Hain+Jamper",
      genres: "Action,Horror",
      status: "ongoing",
      rating: 8.5,
      views: 7600,
      featured: false,
    },
  ];

  for (const m of mangas) {
    await prisma.manga.create({
      data: {
        ...m,
        chapters: {
          create: [
            {
              number: 1,
              title: "Эхлэл",
              pages: {
                create: [
                  { pageNumber: 1, imageUrl: "https://placehold.co/800x1200" },
                  { pageNumber: 2, imageUrl: "https://placehold.co/800x1200" },
                ],
              },
            },
            {
              number: 2,
              title: "Үргэлжлэл",
              pages: {
                create: [
                  { pageNumber: 1, imageUrl: "https://placehold.co/800x1200" },
                ],
              },
            },
          ],
        },
      },
    });
  }

  console.log("Seed амжилттай!");
}

main().finally(() => prisma.$disconnect());