import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  const admin = await prisma.admin.upsert({
    where: { email: "admin@rehab.com" },
    update: {},
    create: {
      email: "admin@rehab.com",
      name: "Admin User",
      role: "admin",
    },
  });
  console.log("Created admin:", admin.email);

  const hipExercises = await Promise.all([
    prisma.exercise.create({
      data: {
        title: "Ankle Pumps",
        condition: "hip",
        description:
          "Move your foot up and down at the ankle. This helps blood circulation.",
        videoUrl: "https://placeholder.rehab/videos/ankle-pumps.mp4",
        tips: "Repeat 10 times every hour. Keep movements slow and controlled.",
      },
    }),
    prisma.exercise.create({
      data: {
        title: "Quad Sets",
        condition: "hip",
        description:
          "Tighten the muscle on the front of your thigh by pushing your knee down into the bed.",
        videoUrl: "https://placeholder.rehab/videos/quad-sets.mp4",
        tips: "Hold for 5 seconds. Repeat 10 times.",
      },
    }),
    prisma.exercise.create({
      data: {
        title: "Gluteal Sets",
        condition: "hip",
        description:
          "Squeeze your buttock muscles together tightly.",
        videoUrl: "https://placeholder.rehab/videos/gluteal-sets.mp4",
        tips: "Hold for 5 seconds. Repeat 10 times.",
      },
    }),
  ]);

  const kneeExercises = await Promise.all([
    prisma.exercise.create({
      data: {
        title: "Straight Leg Raise",
        condition: "knee",
        description:
          "Lie on your back, tighten your thigh muscle and lift your leg 6 inches off the bed.",
        videoUrl: "https://placeholder.rehab/videos/straight-leg-raise.mp4",
        tips: "Hold for 5 seconds. Lower slowly. Repeat 10 times.",
      },
    }),
    prisma.exercise.create({
      data: {
        title: "Knee Bending",
        condition: "knee",
        description:
          "While sitting, slowly bend your knee as far as comfortable, then straighten.",
        videoUrl: "https://placeholder.rehab/videos/knee-bending.mp4",
        tips: "Use a towel under your foot to help slide. Repeat 10 times.",
      },
    }),
    prisma.exercise.create({
      data: {
        title: "Short Arc Quads",
        condition: "knee",
        description:
          "Place a rolled towel under your knee. Straighten your knee by lifting your foot.",
        videoUrl: "https://placeholder.rehab/videos/short-arc-quads.mp4",
        tips: "Hold for 5 seconds at the top. Repeat 10 times.",
      },
    }),
  ]);

  const hipDay1Program = await prisma.program.create({
    data: {
      name: "Hip Recovery - Day 1-2",
      condition: "hip",
      stageLabel: "day_1_2",
      estimatedDuration: 15,
      status: "published",
      sortOrder: 1,
      exercises: {
        create: hipExercises.map((ex, i) => ({
          exerciseId: ex.id,
          sequenceOrder: i + 1,
        })),
      },
    },
  });
  console.log("Created program:", hipDay1Program.name);

  const kneeDay1Program = await prisma.program.create({
    data: {
      name: "Knee Recovery - Day 1-2",
      condition: "knee",
      stageLabel: "day_1_2",
      estimatedDuration: 15,
      status: "published",
      sortOrder: 1,
      exercises: {
        create: kneeExercises.map((ex, i) => ({
          exerciseId: ex.id,
          sequenceOrder: i + 1,
        })),
      },
    },
  });
  console.log("Created program:", kneeDay1Program.name);

  const surgeryCategory = await prisma.educationCategory.create({
    data: {
      name: "Understanding Your Surgery",
      sortOrder: 1,
      videos: {
        create: {
          title: "What to Expect After Hip Replacement",
          description:
            "A brief overview of what happens after your hip replacement surgery.",
          videoUrl: "https://placeholder.rehab/videos/hip-surgery-overview.mp4",
          status: "published",
        },
      },
    },
  });

  await prisma.educationCategory.create({
    data: {
      name: "Recovery Expectations",
      sortOrder: 2,
    },
  });

  await prisma.educationCategory.create({
    data: {
      name: "Do's and Don'ts",
      sortOrder: 3,
    },
  });

  await prisma.educationCategory.create({
    data: {
      name: "Pain Management Guidance",
      sortOrder: 4,
    },
  });

  console.log("Created education categories");

  const patient = await prisma.patient.create({
    data: {
      patientCode: "PAT-001",
      name: "John Doe",
      surgeryType: "hip",
      admissionDate: new Date(),
      recoveryStage: "day_1_2",
      status: "active",
      assignedPrograms: {
        create: {
          programId: hipDay1Program.id,
        },
      },
    },
  });
  console.log("Created patient:", patient.patientCode);

  console.log("Seeding complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
