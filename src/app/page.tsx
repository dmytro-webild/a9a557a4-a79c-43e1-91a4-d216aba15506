"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Coffee, Facebook, Instagram, Music, Phone, Pizza, Sun, Wind } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="compact"
        sizing="large"
        background="noise"
        cardStyle="gradient-radial"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "За нас",
          id: "about",
        },
        {
          name: "Предложения",
          id: "offerings",
        },
        {
          name: "Отзиви",
          id: "reviews",
        },
        {
          name: "Контакти",
          id: "contact",
        },
      ]}
      brandName="MALTA"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="MALTA CAFÉ"
      description="Изтънченост и уют в сърцето на Петрич. Отворени всеки ден."
      buttons={[
        {
          text: "Виж менюто",
          href: "#offerings",
        },
        {
          text: "Маршрут",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/charming-brunette-black-dress-is-standing-by-her-man-who-sits-table-luxury-restaurant_613910-18639.jpg?_wi=1",
          imageAlt: "Malta Café interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/charming-brunette-black-dress-is-standing-by-her-man-who-sits-table-luxury-restaurant_613910-18639.jpg?_wi=2",
          imageAlt: "Malta Café interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/charming-brunette-black-dress-is-standing-by-her-man-who-sits-table-luxury-restaurant_613910-18639.jpg?_wi=3",
          imageAlt: "Malta Café interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/charming-brunette-black-dress-is-standing-by-her-man-who-sits-table-luxury-restaurant_613910-18639.jpg?_wi=4",
          imageAlt: "Malta Café interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/charming-brunette-black-dress-is-standing-by-her-man-who-sits-table-luxury-restaurant_613910-18639.jpg?_wi=5",
          imageAlt: "Malta Café interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/charming-brunette-black-dress-is-standing-by-her-man-who-sits-table-luxury-restaurant_613910-18639.jpg?_wi=6",
          imageAlt: "Malta Café interior",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Място за вдъхновение"
      description="Намираме се на ул. Вардар 10. Malta Café съчетава стилна обстановка с професионално обслужване. Перфектната дестинация за сутрешно кафе, бизнес срещи или вечерно наргиле."
      tag="За нас"
      imageSrc="http://img.b2bpic.net/free-photo/handsome-guy-hugging-young-cheerful-lady-table_23-2148016786.jpg"
    />
  </div>

  <div id="offerings" data-section="offerings">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Coffee,
          title: "Кафе и напитки",
          description: "Перфектно изпечени зърна и класически рецепти.",
        },
        {
          icon: Coffee,
          title: "Авторски коктейли",
          description: "Освежаващи напитки за вашия вечерен релакс.",
        },
        {
          icon: Pizza,
          title: "Пресни пици",
          description: "Винаги свежи съставки, изпечени на място.",
        },
        {
          icon: Wind,
          title: "Наргиле",
          description: "Най-доброто преживяване с разнообразни аромати.",
        },
        {
          icon: Sun,
          title: "Закуски",
          description: "Сладки и солени хапки за добро начало.",
        },
        {
          icon: Music,
          title: "Музика",
          description: "Приятна атмосфера в центъра на града.",
        },
      ]}
      title="Нашите Предложения"
      description="От ароматно еспресо до авторски коктейли — насладете се на всяка глътка."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Иван Иванов",
          handle: "@ivan.ivanov",
          testimonial: "Изключително съм впечатлен от наргилето! Страхотно!",
          imageSrc: "http://img.b2bpic.net/free-photo/dreamy-beautiful-woman-student-sitting-cafe-with-books-magazines-smiling-holding-phone-thinking_176420-12422.jpg?_wi=1",
        },
        {
          id: "2",
          name: "Gogo 19",
          handle: "@gogo19",
          testimonial: "Прекрасно място с чудесен персонал. Силно препоръчвам!",
          imageSrc: "http://img.b2bpic.net/free-photo/cafe-phone-female-tablet-woman_1303-2068.jpg",
        },
        {
          id: "3",
          name: "Stars Family",
          handle: "@stars.fam",
          testimonial: "Свежо обслужване, централна локация. Работят и в неделя!",
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-girl-with-wavy-hair-talking-by-phone-holding-cup-hand-sitting-window-sill-room-with-blue-turquoise-wall-wearing-nice-pajama-flowers_197531-2814.jpg",
        },
        {
          id: "4",
          name: "Елена Петрова",
          handle: "@elena.p",
          testimonial: "Перфектната атмосфера за работа и отдих в Петрич.",
          imageSrc: "http://img.b2bpic.net/free-photo/african-boy-caucasian-girls-are-laughing-cosy-open-air-cafe-hot-sunny-day_8353-9768.jpg",
        },
        {
          id: "5",
          name: "Виктор Марков",
          handle: "@viktor.m",
          testimonial: "Страхотно кафе и много уютна обстановка, често идвам тук.",
          imageSrc: "http://img.b2bpic.net/free-photo/dreamy-beautiful-woman-student-sitting-cafe-with-books-magazines-smiling-holding-phone-thinking_176420-12422.jpg?_wi=2",
        },
      ]}
      title="Отзиви от гостите"
      description="Чуйте какво казват нашите клиенти."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactFaq
      animationType="slide-up"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Работите ли в неделя?",
          content: "Да, Malta Café е отворено всеки ден от 08:00 до 00:00.",
        },
        {
          id: "f2",
          title: "Къде се намирате?",
          content: "Намираме се в центъра на Петрич, ул. Вардар 10.",
        },
        {
          id: "f3",
          title: "Предлагате ли храна?",
          content: "Да, предлагаме разнообразие от пресни пици, закуски и десерти.",
        },
      ]}
      ctaTitle="Заповядайте в Malta"
      ctaDescription="Очакваме ви всеки ден на ул. Вардар 10."
      ctaButton={{
        text: "Обадете се",
        href: "tel:+359888302417",
      }}
      ctaIcon={Phone}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="MALTA CAFÉ"
      copyrightText="© 2025 Malta Café, Петрич. Всички права запазени."
      socialLinks={[
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
