import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // Read the AI tools data
  const dataPath = path.join(__dirname, '..', 'data', 'ai_tools_data.json');
  const toolsData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

  console.log(`Found ${toolsData.length} tools to seed`);

  // Create admin user (john@doe.com)
  const adminPasswordHash = await bcrypt.hash('johndoe123', 10);
  const adminUser = await prisma.user.upsert({
    where: { email: 'john@doe.com' },
    update: {},
    create: {
      email: 'john@doe.com',
      password: adminPasswordHash,
      name: 'Admin User',
    },
  });
  console.log(`Admin user created: ${adminUser.email}`);

  // Clear existing tools
  await prisma.tool.deleteMany({});
  console.log('Cleared existing tools');

  // Seed tools
  for (const [index, toolData] of toolsData.entries()) {
    try {
      // Extract domain from URL for logo
      const urlObj = new URL(toolData.url);
      const domain = urlObj.hostname;
      
      // Special handling for GitHub repos - use their OpenGraph image
      let logoUrl;
      if (domain === 'github.com') {
        const pathParts = urlObj.pathname.split('/').filter(p => p);
        if (pathParts.length >= 2) {
          logoUrl = `https://opengraph.githubassets.com/1/${pathParts[0]}/${pathParts[1]}`;
        } else {
          logoUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
        }
      } else {
        logoUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
      }
      
      const screenshotUrl = `https://image.thum.io/get/width/400/crop/600/noanimate/${toolData.url}`;

      // Assign popularity score and featured status
      const popularityScore = Math.floor(Math.random() * 1000);
      const featured = toolData.tags?.includes('Featured') || false;

      await prisma.tool.create({
        data: {
          name: toolData.name,
          url: toolData.url,
          description: toolData.description,
          category: toolData.category,
          logoUrl,
          screenshotUrl,
          tags: toolData.tags || [],
          popularityScore,
          featured,
        },
      });

      if ((index + 1) % 10 === 0) {
        console.log(`Seeded ${index + 1} tools...`);
      }
    } catch (error) {
      console.error(`Error seeding tool ${toolData.name}:`, error);
    }
  }

  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });