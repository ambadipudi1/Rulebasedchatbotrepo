export interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export const faqs: FAQ[] = [
  {
    id: 1,
    category: 'Battery',
    question: 'How do I improve my phone battery life?',
    answer:
      'To extend battery life: lower screen brightness, disable background app refresh for unused apps, turn off location services when not needed, use battery saver mode, disable push email in favor of fetch, and keep your phone cool — heat degrades lithium-ion batteries faster.',
  },
  {
    id: 2,
    category: 'Battery',
    question: 'How long should a phone battery last on a single charge?',
    answer:
      'Most modern smartphones last between 8 to 15 hours of active use or 1 to 3 days on standby. Flagship phones with high refresh rate displays tend to drain faster. Battery capacity is measured in mAh — typical phones range from 3,000 to 5,000 mAh.',
  },
  {
    id: 3,
    category: 'Battery',
    question: 'Is it bad to charge my phone overnight?',
    answer:
      'Modern phones use lithium-ion batteries with smart charging controllers that stop drawing power at 100%. However, keeping the battery at full charge for long periods can reduce its lifespan over time. Many phones now offer "optimized charging" that delays reaching 100% until near your wake time.',
  },
  {
    id: 4,
    category: 'Software',
    question: 'How often should I update my phone software?',
    answer:
      'You should install software updates as soon as they are available. Updates include security patches that protect against vulnerabilities, bug fixes, and performance improvements. Most Android phones receive updates monthly for security and 2-3 years for full OS versions; iPhones typically get 5-6 years of iOS updates.',
  },
  {
    id: 5,
    category: 'Software',
    question: 'How do I free up storage space on my phone?',
    answer:
      'To free storage: delete old photos and videos (use cloud backup like Google Photos or iCloud), clear app caches in Settings > Storage, uninstall apps you no longer use, delete large message attachments, and offload unused apps. Most phones also have a built-in storage manager that suggests what to remove.',
  },
  {
    id: 6,
    category: 'Software',
    question: 'Why is my phone running slow?',
    answer:
      'A slow phone can be caused by: low storage space (keep at least 10% free), too many background apps, outdated software, cached data buildup, or an aging battery (iOS shows "Battery Health"). Restart your phone weekly, clear caches, or perform a factory reset if problems persist.',
  },
  {
    id: 7,
    category: 'Hardware',
    question: 'What is the difference between OLED and LCD screens?',
    answer:
      'OLED displays have individually-lit pixels that can turn completely off, producing true blacks and higher contrast. LCD screens use a backlight, so blacks appear dark gray. OLED is more power-efficient for dark content and offers richer colors, while LCD is cheaper and avoids burn-in issues.',
  },
  {
    id: 8,
    category: 'Hardware',
    question: 'How much RAM does my phone need?',
    answer:
      'For most users, 4-6 GB of RAM is sufficient for daily tasks and social media. 8 GB handles multitasking and light gaming well. 12 GB or more is ideal for heavy gaming, video editing, or power users. More RAM does not always mean better performance — the processor and software optimization matter too.',
  },
  {
    id: 9,
    category: 'Hardware',
    question: 'What does the phone processor do?',
    answer:
      'The processor (or SoC — System on a Chip) is the brain of your phone. It runs the operating system, apps, graphics, and handles AI tasks. Faster processors with more cores mean smoother multitasking, better gaming, and longer software support. Qualcomm Snapdragon and Apple A-series are leading mobile processors.',
  },
  {
    id: 10,
    category: 'Camera',
    question: 'How many megapixels do I need for good photos?',
    answer:
      'Megapixels alone do not determine photo quality. After about 12 MP, sensor size, pixel size, image processing, and lens quality matter far more. A 12 MP flagship camera often outperforms a 108 MP budget camera. Look for optical image stabilization, large sensors, and good low-light performance instead of megapixel count.',
  },
  {
    id: 11,
    category: 'Camera',
    question: 'What is optical zoom versus digital zoom?',
    answer:
      'Optical zoom uses physical lens movement to magnify the image without quality loss — it produces sharp, detailed photos. Digital zoom crops and enlarges the image digitally, which reduces quality and detail. For clear zoomed photos, prefer phones with a dedicated telephoto lens offering 2x, 3x, or 5x optical zoom.',
  },
  {
    id: 12,
    category: 'Camera',
    question: 'Why are my photos blurry?',
    answer:
      'Blurry photos are usually caused by: camera shake (hold steady or use a tripod), dirty lens (wipe with a microfiber cloth), low light without Night Mode, slow shutter speed, or subject movement. Clean the lens, tap to focus, enable image stabilization, and use Night Mode in dark environments.',
  },
  {
    id: 13,
    category: 'Connectivity',
    question: 'What is 5G and do I need it?',
    answer:
      '5G is the fifth generation of mobile networks, offering speeds up to 100x faster than 4G with lower latency. You need a 5G-capable phone and a 5G network in your area. Most new phones now support 5G. It benefits streaming, gaming, and downloads, but coverage is still expanding in many regions.',
  },
  {
    id: 14,
    category: 'Connectivity',
    question: 'Why does my phone keep losing Wi-Fi connection?',
    answer:
      'Wi-Fi drops can be caused by: being too far from the router, interference from other devices, outdated router firmware, incorrect network settings, or a phone software bug. Try forgetting and reconnecting to the network, restarting your router, toggling airplane mode, or resetting network settings.',
  },
  {
    id: 15,
    category: 'Connectivity',
    question: 'How do I pair my phone with Bluetooth devices?',
    answer:
      'To pair via Bluetooth: turn on Bluetooth in Settings, put your device (headphones, speaker, watch) in pairing mode, then select it from the list of available devices on your phone. Pairing codes are usually 0000 or 000000, or are confirmed automatically. Keep devices within 10 meters for a stable connection.',
  },
  {
    id: 16,
    category: 'Security',
    question: 'Is fingerprint or face unlock more secure?',
    answer:
      'Face unlock with 3D depth sensing (like Face ID on iPhone) is generally more secure than fingerprint sensors. Capacitive and ultrasonic fingerprint sensors are secure and convenient. Avoid 2D photo-based face unlock on budget phones, as it can be fooled by a photo. For banking apps, use fingerprint or Face ID.',
  },
  {
    id: 17,
    category: 'Security',
    question: 'How do I back up my phone data?',
    answer:
      'For Android: use Google One backup for apps, settings, photos, and contacts. For iPhone: use iCloud or connect to a computer for a full backup via Finder/iTunes. Back up regularly so data is safe if your phone is lost or stolen. Cloud backups run automatically over Wi-Fi when charging.',
  },
  {
    id: 18,
    category: 'Security',
    question: 'What should I do if I lose my phone?',
    answer:
      'Use Find My iPhone (iOS) or Find My Device (Android) to locate, lock, or erase your phone remotely. Report the loss to your carrier to suspend service and prevent unauthorized use. Change passwords for email, banking, and social accounts. File a police report if needed for insurance claims.',
  },
  {
    id: 19,
    category: 'Water',
    question: 'What does the IP rating on a phone mean?',
    answer:
      'IP (Ingress Protection) ratings indicate how well a phone resists dust and water. The first digit is dust protection (0-6, with 6 being fully dust-tight) and the second is water resistance (0-9). IP68 means dust-tight and survives submersion in 1.5m of freshwater for 30 minutes. It does not cover saltwater or high-pressure water.',
  },
  {
    id: 20,
    category: 'Water',
    question: 'What should I do if my phone gets wet?',
    answer:
      'If your phone gets wet: turn it off immediately, remove the case and SIM tray, wipe it dry with a microfiber cloth, and let it air-dry for 24-48 hours. Do NOT use a hair dryer, rice, or charge it while wet. For water-resistant phones, still dry the charging port before connecting a cable, or wireless charging is safest.',
  },
];
