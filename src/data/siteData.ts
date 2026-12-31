export const SITE_INFO = {
  name: "Rainbow Jewellers",
  malayalamName: "റെയിൻബോ ജൂവലേഴ്സ്",
  tagline:
    "Crafting trust and elegance for generations. Discover timeless pieces that celebrate life's most precious moments.",
  locationShort: "Kilimanoor, Thiruvananthapuram",
  address: "Kilimanoor, Thiruvananthapuram, Kerala 695601",
  hours: "Open · Closes at 8 PM",
  hoursShort: "Open until 8 PM",
  phone: "9447450837",
  whatsappUrl: "https://wa.me/919447450837",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rainbow+Jewellers+Kilimanoor+Thiruvananthapuram+Kerala+695601",
  rating: "4.4",
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Collections", href: "/collections", icon: "diamond" },
  { label: "About", href: "/about", icon: "info" },
  { label: "Contact", href: "/contact", icon: "mail" },
] as const;

export const FEATURED_COLLECTIONS = [
  {
    title: "Traditional Gold",
    subtitle: "Explore 22K Heritage Pieces",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC6f0ipKOkkECk-eKFdN4KKvDEtnUWljm43rVM1vtqRgxhdnTEAE2Uh3bKen1PSoLynkaVpSzGT9PHB44bc7LXxjqscfHI6IX6ATDL-8eLHr7g4OfBY1LQGViyncflQdLkUx9qpTmtfvZs2NgEUfo1d7LtTLVcH6oNs3ebmqhGK76D8xwRfJtTAsTWcgITPvcn-RSmRxDEoZ96x7SeIE2_0NC-F85J0XU8lDdXAUYM",
    alt: "Traditional Kerala style 22K gold bangle featuring intricate filigree work",
    staggered: false,
  },
  {
    title: "Diamond Rings",
    subtitle: "Timeless Elegance",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDuBVMqLYrJiyJOckEBwpGxFf2v-dvHqquVZstE7JBOtWJi7pLiVuQITC7aSmEVU3So0O3OnpHfFkMk-5c6r9MD-E3sP_Lu8UUnEpRJyq4XdIrx1BY9FKOxPe8sOXAmD6zNIBlVu63iG-BVrw7HDiUgrkfX-kRftDaYOVclJ9ubA6y8dzCgdcuVl_e9Zqpipu2rn80KfYybGP46jtyAUopeKGvLwFlaYDNAfqQF9jZuGlaPmoGQx7CE",
    alt: "Delicate modern diamond engagement ring displayed on ivory marble",
    staggered: true,
  },
  {
    title: "Bridal Sets",
    subtitle: "For Your Special Day",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC6YNHDxbcI_ondvnhFEpyZVwvQqN2TlXSZI7cImgROaG5HDQrYd1c3ac71HmOoM6uncPxNz6gI8p1OeC338XNKnPy317wAGjhwevksPq6g3KMozKaU8gcWPLV-wejW_ZkZtc7XF7B7DPXzdq0nhs51vSQjgWtnEcEL6bHh7JV2wCb-vlK-rilXo_pEWHXRd7kIO0Yor0GomkL6tQfKwAAenhK-OnQZSFTADSyXIlU",
    alt: "Layered South Indian temple gold bridal necklace with red and green stones",
    staggered: false,
  },
] as const;

export const COLLECTION_CATEGORIES = [
  {
    title: "Gold Jewellery",
    slug: "gold",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCXQewN1YRKclQPNeeXiYt4AFxIkezemVZmqkWCZAO9yf1UmsWnOS5G6IC9XGY_IG94TqulVQ9Ao_tiTqwAiDktlojNWZ18Kd_pAyj2-JGF1ZVaR2p0tvaNQc1AijxXwpIDCTAVavCvqzQPffbQHURsJxzC6JilmD3B0-yplC9YaKWl4LgJg_ckFUNzqQaLL5_5UK1KzxC-D1wk5xd53-utcToOqg33Sgq5YAJpMzA",
    alt: "Intricate 22k gold necklace displayed on white marble surface",
    offsetClass: "",
  },
  {
    title: "Rings",
    slug: "rings",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDLx_y6KsO1Ub6peAvBAQcQqPbyVNGwloOHqq1Q-QCFswBczYGd9ILGKtOudjdJGm40ai_T_mgZZ0n3ZVGk_Wq4ToeujrLdxZYuGOhmmGoQPjhSrmAYgjULCdceMnhJ39r7MRfJx_CY0jtewBTH4bz7Mr4yi7Kg-MaXJy8ARLw3NhIm76AzMru5bWmMts-opJggLKLo_dUXG_43mx7ujyvMdpIgUMRGC7S2t12nxu4",
    alt: "Solitary diamond ring presented against an airy soft ivory background",
    offsetClass: "md:translate-y-12",
  },
  {
    title: "Necklaces",
    slug: "necklaces",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCHg3rXKNncO2xYx-qSgkxPbMECy1BBxIip4Ssk80kf6iJqItM_i5wOY9xWOmjEQCZcXi4-HIf9UKXctDZYBXfs8rwQVdryQtC0ZJfUNAsjSN_Dbple4BHqnfet-NDUH6vQocR9WSi_KNQpHVYDx_gqaBUeDtVtmPo9c4Q3fLd31W8Xbk0K_pI4FiZIpPltgPhXdK0DP5mTzCf3Ff4lLD7CE_xBZ6n_Yq_VQhpgnCM",
    alt: "Multi-layered pearl and gold necklace in soft studio lighting",
    offsetClass: "",
  },
  {
    title: "Earrings",
    slug: "earrings",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDbgHe0C4yprIhTjcsJV6_sj1Oq7b3EaIP-c6c-Iu-Q-Ku5IrKA5re1fv16gzlwrUbyHHTBF7E8n2LP75zQJ2vjIPcFrZmTnRhOV0lhlO3rEgYRa6zA1VaBKaMoYbdmWC2z7LZtwO_73ZLHpIym-2AmFidm2YgNZhLwwHqRc1NvoiNCMovLaAyB-tG-alDb8ER7DVo0E2ozbg8afkNQJnkToZ95NrFzEpoCqrkVB1g",
    alt: "Traditional chandelier earrings crafted in gold with precious stones",
    offsetClass: "lg:-translate-y-12",
  },
  {
    title: "Bangles",
    slug: "bangles",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBqJ6YVb6qPZcYJXW7CDUXjxQQNK1tYK2exDIQ8O4hhzIrJvJh16Yy9hXNruaLTEYiUN8suShwWvrUBQebWsaEkb-W7_l_318q_pvUhR6afz0dTsPGYem6mRGMs4c9RPOvjLHCfMyqGfwrppht8P2dQV24EHaCNNcon59waO3uVpGB4OXyxLFbb2mEtj5QEcIyn7WcyO-lBFP52S_teGnc3oHWx8UGM8HFERRxU9XU",
    alt: "Stack of intricately textured 22k gold bangles",
    offsetClass: "",
  },
  {
    title: "Chains",
    slug: "chains",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCQy4ZXgjN5OTHdCc2OBZjTPu8QM6QS1gux6VDnRthnEMBDGqZ2Czg8Kby9CLPjfoI3dCmu-WFEVPuxbksUXz_Laib2f0ITCgCryGpLjzoneMCrg4DNMcaI5V_8QSTxUki32VL2MV6e30ECnvvfmo8A0O9m5IG6PY6QeGpupbbZF6597S97EfMn7rqAeAgtMZ1orVA8USkrapKyQlQTLuruMrwGHLeQCEwrmGG8uCU",
    alt: "Delicate woven gold chain resting in curves on a light background",
    offsetClass: "lg:-translate-y-12",
  },
] as const;

export const IMAGES = {
  homeHero:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAV3f5CfA3BfMU7uuVPCChphuC0DGmKKmDWSHBiUUUcWehtwljFSQGTkjNbJ5WEKPSWovMpFDmdBFiSoE5xHc-pqLc09anN4t6XXrgvINjXsv3pEIWAXGaS5e4kkhIH3zrfqW4RtdVCpdTGFpCY2tJrX4lc_cgd6yIIVfcv8FpclIo0FeddL89BHOZKRNMPyIOjup9mGSosy4stPTwCQTLN8NuSPJY9LzXuOCq9JKG7tEGxDHRp940t",
  homeShowroom:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBTaV19rG04k3GBwn2QAtreNaI5nFAPUbk1mPu2ErycBX8cJPzJQFwRL4gib7-SD7kbwdIX1MpfP8AQd08CNXOJuZmK5j6HnCfhGnxqZBAhSDcH-umLOO7EKLCQHhKAE-NEsduv5bqUyCReliBT7Jf2-tW3cJ306O-XgH2WbvpzMTg4fTdZ82beDsM7g3q5wMn4wTo0WlwXpaZgiMRm9wJoH1vwO9jXDy1w_nvFMok",
  aboutHero:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDD9B7ymvDALZREjQ3cIqefU2lmV1ORpGk1v33osCpxULvDerGWvHxPMYBty-JqCJZmsEvsNxfbYbLXa6XwLZ6iFkxpmQd9hFps2lGSfsI61NBoAGb9YN_L8yI1rQNOKxg1w8JVIRF9eoJCdGf4for1hnJ4v_L3kZTL7BO97TeJLLSrERfhhy22PiB35s3K8zvnbx-vKBznolYNsuTdVMRoUVJBpexD25UEDtif_Io",
  aboutCraftsmanship:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB4Dj173vSGyCOt7ufgqCFA2yOCilj8-HybnQOaQ-XI7bM40NtCz0SnYAOOh1JiOpkAeBIcXf3nMKAPoWsgjmXK-lGlyy14iiuetdWKSaNg1vjuxboUJBBYbgaCTTT7TFXYoTWO2bE1ch6zlbhhZd2Resc5GhTKZQoGPk8hVCP_67RCGBVqobecMU0_8ePSgb0U3jZ-KBdkm4T6uETbAXfCmri5vyV9WqxExLYqV13ZKhZ1QOfHtzEp",
} as const;
