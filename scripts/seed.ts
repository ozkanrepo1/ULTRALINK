
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  try {
    // Create default users
    const adminPassword = await bcrypt.hash('johndoe123', 12);
    const testUserPassword = await bcrypt.hash('admin123', 12);

    // Default test account (hidden from user)
    await prisma.user.upsert({
      where: { email: 'john@doe.com' },
      update: {},
      create: {
        email: 'john@doe.com',
        password: adminPassword,
        firstName: 'John',
        lastName: 'Doe',
        role: 'admin',
      },
    });

    // Admin user account
    await prisma.user.upsert({
      where: { email: 'admin@bakim.com' },
      update: {},
      create: {
        email: 'admin@bakim.com',
        password: testUserPassword,
        firstName: 'Sistem',
        lastName: 'Yöneticisi',
        role: 'admin',
      },
    });

    console.log('✅ Users created');

    // Create sample machines
    const machines = [
      {
        code: 'MK-001',
        name: 'CNC Torna Makinesi',
        type: 'cnc',
        manufacturer: 'HAAS',
        model: 'ST-20Y',
        serialNo: 'HST20Y-2023001',
        location: 'Üretim Hattı 1',
        technicalSpecs: 'Max. çap: 320mm, Max. boy: 760mm, Chuck: 8"',
        status: 'active'
      },
      {
        code: 'MK-005',
        name: 'Kaynak Robot',
        type: 'kaynak',
        manufacturer: 'KUKA',
        model: 'KR-16-2',
        serialNo: 'KR162-2024005',
        location: 'Kaynak Bölümü',
        technicalSpecs: 'Payload: 16kg, Reach: 1611mm, 6-axis',
        status: 'maintenance'
      },
      {
        code: 'MK-012',
        name: 'Hidrolik Press',
        type: 'pres',
        manufacturer: 'SCHULER',
        model: 'MSP-250',
        serialNo: 'MSP250-2022012',
        location: 'Press Bölümü',
        technicalSpecs: 'Force: 250 ton, Stroke: 400mm, Bed: 1200x800mm',
        status: 'active'
      }
    ];

    for (const machine of machines) {
      await prisma.machine.upsert({
        where: { code: machine.code },
        update: {},
        create: machine,
      });
    }

    console.log('✅ Sample machines created');

    // Create sample devices
    const devices = [
      {
        code: 'KLB-003',
        name: 'Dijital Kumpas',
        type: 'kumpas',
        manufacturer: 'MITUTOYO',
        model: 'CD-15CPX',
        serialNo: 'CD15CPX-2023003',
        measurementRange: '0-150 mm',
        precision: '0.01 mm',
        calibrationPeriod: 6,
        lastCalibrationDate: new Date('2024-01-15'),
        nextCalibrationDate: new Date('2024-07-15'),
        usageLocation: 'Kalite Kontrol',
        responsiblePerson: 'Ahmet Kaya',
        status: 'active'
      },
      {
        code: 'KLB-007',
        name: 'Mikrometre Seti',
        type: 'mikrometre',
        manufacturer: 'MITUTOYO',
        model: 'MDC-25S',
        serialNo: 'MDC25S-2023007',
        measurementRange: '0-25 mm',
        precision: '0.001 mm',
        calibrationPeriod: 6,
        lastCalibrationDate: new Date('2023-12-20'),
        nextCalibrationDate: new Date('2024-06-20'),
        usageLocation: 'Kalite Kontrol',
        responsiblePerson: 'Mehmet Demir',
        status: 'active'
      },
      {
        code: 'KLB-010',
        name: 'Komparatör Saati',
        type: 'komparator',
        manufacturer: 'KÄFER',
        model: 'FU-200',
        serialNo: 'FU200-2024010',
        measurementRange: '0.2 mm',
        precision: '0.001 mm',
        calibrationPeriod: 12,
        lastCalibrationDate: new Date('2024-01-10'),
        nextCalibrationDate: new Date('2025-01-10'),
        usageLocation: 'Üretim Kontrol',
        responsiblePerson: 'Fatma Özkan',
        status: 'active'
      }
    ];

    for (const device of devices) {
      await prisma.device.upsert({
        where: { code: device.code },
        update: {},
        create: device,
      });
    }

    console.log('✅ Sample devices created');

    // Create sample maintenance checklists
    const checklists = [
      {
        name: 'CNC Torna Periyodik Bakım',
        description: 'CNC torna makineleri için standart bakım kontrol listesi',
        items: [
          'Yağ seviyesi kontrolü',
          'Soğutma sistemi kontrolü',
          'Takım değiştirici kontrolü',
          'Chuck ayar kontrolü',
          'Gres noktalari kontrolü',
          'Hava basıncı kontrolü',
          'Temizlik'
        ]
      },
      {
        name: 'Kaynak Robot Bakımı',
        description: 'Kaynak robotları için bakım kontrol listesi',
        items: [
          'Kablo bağlantıları kontrolü',
          'Kaynak torch temizliği',
          'Gaz akış kontrolü',
          'Hareket eksenlerinin kontrolü',
          'Sensör kalibrasyonu',
          'Program backup kontrolü'
        ]
      }
    ];

    for (const checklist of checklists) {
      const existingChecklist = await prisma.maintenanceChecklist.findFirst({
        where: { name: checklist.name }
      });

      if (!existingChecklist) {
        await prisma.maintenanceChecklist.create({
          data: {
            name: checklist.name,
            description: checklist.description,
            items: checklist.items
          }
        });
      }
    }

    console.log('✅ Sample maintenance checklists created');

    // Create sample maintenance records
    const machine1 = await prisma.machine.findFirst({ where: { code: 'MK-001' } });
    const machine2 = await prisma.machine.findFirst({ where: { code: 'MK-005' } });
    const machine3 = await prisma.machine.findFirst({ where: { code: 'MK-012' } });

    if (machine1) {
      await prisma.maintenanceRecord.upsert({
        where: { id: 'MR-001' },
        update: {},
        create: {
          id: 'MR-001',
          machineId: machine1.id,
          scheduledDate: new Date('2024-12-15'),
          maintenanceType: 'Periyodik Bakım',
          status: 'scheduled',
          notes: 'Rutin periyodik bakım'
        },
      });
    }

    if (machine2) {
      await prisma.maintenanceRecord.upsert({
        where: { id: 'MR-002' },
        update: {},
        create: {
          id: 'MR-002',
          machineId: machine2.id,
          scheduledDate: new Date('2024-12-10'),
          maintenanceType: 'Önleyici Bakım',
          status: 'scheduled',
          notes: 'Kaynak torch değişimi gerekli'
        },
      });
    }

    if (machine3) {
      await prisma.maintenanceRecord.upsert({
        where: { id: 'MR-003' },
        update: {},
        create: {
          id: 'MR-003',
          machineId: machine3.id,
          scheduledDate: new Date('2024-12-20'),
          maintenanceType: 'Zorunlu Bakım',
          status: 'scheduled',
          notes: 'Güvenlik sistemi kontrolü'
        },
      });
    }

    console.log('✅ Sample maintenance records created');

    console.log('✅ Database seeded successfully!');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
