export const icon = (letter, color) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" rx="18" fill="${color}"/><text x="40" y="54" font-size="38" font-family="Arial" font-weight="700" text-anchor="middle" fill="white">${letter}</text></svg>`
  )}`;

export const navItems = [
  { id: 1, label: 'Главная', link: '/' },
  { id: 2, label: 'Сервисы', link: '/products' },
  { id: 4, label: 'Аналитика', link: '/analytics' },
  { id: 5, label: 'Сообщество', link: '/users' },
  { id: 6, label: 'Задачи', link: '/tasks' },
  { id: 7, label: 'О проекте', link: '/about' }, // всегда последняя вкладка
];

export const categories = ['Все', 'Видео', 'Музыка', 'Работа', 'Облако', 'Игры'];

export const testimonials = [
  { id: 1, authorName: 'Мария Ким', authorRole: ' Студентка', avatar: icon('М', '#5E7A3F'), text: 'Наконец увидела, сколько трачу на сервисы. Отменила две лишние подписки.', date: '14.09.2026' },
  { id: 2, authorName: 'Данияр Сатов', authorRole: ' Фрилансер', avatar: icon('Д', '#5E7A3F'), text: 'Задачи спасают: записываю, когда отменить пробный период.', date: '20.09.2026' },
  { id: 3, authorName: 'Алина Ержан', authorRole: ' Дизайнер', avatar: icon('А', '#5E7A3F'), text: 'Удобные категории и понятная аналитика по месяцам.', date: '23.09.2026' },
];

export const socialLinks = [
  { id: 1, platform: 'Telegram', url: 'https://t.me', icon: 'send' },
  { id: 2, platform: 'Instagram', url: 'https://instagram.com', icon: 'camera' },
  { id: 3, platform: 'GitHub', url: 'https://github.com', icon: 'code' },
];
