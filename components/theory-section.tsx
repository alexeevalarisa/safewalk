"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ChevronDown, 
  TrafficCone, 
  Eye, 
  Headphones, 
  Moon, 
  CloudRain, 
  Car, 
  Users,
  Bike,
  AlertTriangle
} from "lucide-react"
import {
  CrosswalkIllustration,
  TrafficLightIllustration,
  NightSceneIllustration,
  RainyIllustration,
  PhoneDistractionIllustration,
  GroupCrossingIllustration,
  BikeCrossingIllustration
} from "@/components/illustrations"

const theoryTopics = [
  {
    id: "crosswalk",
    icon: TrafficCone,
    title: "Пешеходный переход",
    shortDesc: "Как правильно переходить дорогу",
    illustration: CrosswalkIllustration,
    content: [
      {
        subtitle: "Виды переходов",
        text: "Существует несколько видов пешеходных переходов: наземные (зебра), подземные и надземные. Наземные переходы бывают регулируемые (со светофором) и нерегулируемые."
      },
      {
        subtitle: "Правила перехода",
        text: "Перед выходом на проезжую часть остановись и посмотри налево, затем направо, потом снова налево. Убедись, что все машины остановились или находятся на безопасном расстоянии."
      },
      {
        subtitle: "Важно помнить",
        text: "Даже на зелёный сигнал светофора сначала убедись, что водители тебя видят и пропускают. Не выбегай на дорогу внезапно — водитель может не успеть затормозить."
      }
    ]
  },
  {
    id: "traffic-light",
    icon: Eye,
    title: "Светофор для пешеходов",
    shortDesc: "Что означают сигналы светофора",
    illustration: TrafficLightIllustration,
    content: [
      {
        subtitle: "Красный сигнал",
        text: "Красный сигнал означает «СТОЙ». Переходить дорогу на красный свет запрещено, даже если машин не видно. Машина может появиться внезапно на большой скорости."
      },
      {
        subtitle: "Зелёный сигнал",
        text: "Зелёный сигнал означает «ИДИ». Но даже на зелёный нужно сначала посмотреть по сторонам и убедиться, что машины остановились."
      },
      {
        subtitle: "Мигающий зелёный",
        text: "Если зелёный мигает — скоро загорится красный. Если ты ещё не начал переходить — подожди следующего зелёного. Если уже на дороге — продолжай движение, не беги."
      }
    ]
  },
  {
    id: "headphones",
    icon: Headphones,
    title: "Наушники и телефон",
    shortDesc: "Почему отвлекаться опасно",
    illustration: PhoneDistractionIllustration,
    content: [
      {
        subtitle: "Опасность наушников",
        text: "В наушниках ты не слышишь звук приближающегося транспорта, сигналы машин и предупреждения других людей. Сними наушники за 10-15 метров до перехода."
      },
      {
        subtitle: "Телефон и дорога",
        text: "Когда смотришь в телефон, ты не видишь дорогу, машины и сигналы светофора. 80% несчастных случаев с пешеходами связаны с отвлечением на гаджеты."
      },
      {
        subtitle: "Правило безопасности",
        text: "Убери телефон в карман или сумку перед переходом. Сообщение или видео подождут — твоя безопасность важнее."
      }
    ]
  },
  {
    id: "night",
    icon: Moon,
    title: "Движение в темноте",
    shortDesc: "Как быть заметным ночью",
    illustration: NightSceneIllustration,
    content: [
      {
        subtitle: "Проблема видимости",
        text: "В тёмное время суток водитель видит пешехода в тёмной одежде с расстояния всего 25-30 метров. При скорости 60 км/ч машине нужно минимум 40 метров для остановки."
      },
      {
        subtitle: "Световозвращатели (фликеры)",
        text: "Фликер увеличивает видимость до 150-200 метров. Носи фликеры на одежде, рюкзаке, сумке. Размести их так, чтобы они были видны со всех сторон."
      },
      {
        subtitle: "Светлая одежда",
        text: "Выбирай светлую или яркую одежду для прогулок в тёмное время. Белый, жёлтый, оранжевый цвета лучше всего видны водителям."
      }
    ]
  },
  {
    id: "weather",
    icon: CloudRain,
    title: "Плохая погода",
    shortDesc: "Особенности движения в дождь и снег",
    illustration: RainyIllustration,
    content: [
      {
        subtitle: "Тормозной путь",
        text: "В дождь и снег тормозной путь машины увеличивается в 2-3 раза. Водителю сложнее остановиться, поэтому будь особенно внимателен."
      },
      {
        subtitle: "Видимость",
        text: "В дождь, снег или туман водители хуже видят пешеходов. Не прячься под капюшоном — он ограничивает твой обзор. Используй зонт так, чтобы видеть дорогу."
      },
      {
        subtitle: "Лужи и гололёд",
        text: "Осторожно возле луж — машины могут обрызгать. На гололёде не перебегай дорогу — можно упасть прямо на проезжей части."
      }
    ]
  },
  {
    id: "parking",
    icon: Car,
    title: "Припаркованные машины",
    shortDesc: "Скрытая опасность у дороги",
    content: [
      {
        subtitle: "Ограниченный обзор",
        text: "Припаркованные машины закрывают обзор и тебе, и водителям на дороге. Никогда не выбегай на дорогу из-за стоящей машины."
      },
      {
        subtitle: "Правильный алгоритм",
        text: "Подойди к краю припаркованной машины, остановись. Осторожно выгляни и посмотри по сторонам. Только убедившись в безопасности, начинай переход."
      },
      {
        subtitle: "Внимание к фарам",
        text: "Если у припаркованной машины горят фары или работает двигатель — она может начать движение. Не проходи близко перед такой машиной."
      }
    ]
  },
  {
    id: "group",
    icon: Users,
    title: "Переход группой",
    shortDesc: "Правила для компании друзей",
    illustration: GroupCrossingIllustration,
    content: [
      {
        subtitle: "Не толкайся",
        text: "Когда переходишь дорогу с друзьями, не толкайся и не играй. Один случайный толчок может вытолкнуть человека под машину."
      },
      {
        subtitle: "Держись вместе",
        text: "Не растягивайся через всю дорогу. Переходи компактной группой, чтобы водители могли вас быстрее пропустить."
      },
      {
        subtitle: "Не отвлекайся",
        text: "Разговоры и смех с друзьями отвлекают от дороги. Договоритесь: сначала переходим — потом общаемся."
      }
    ]
  },
  {
    id: "bike",
    icon: Bike,
    title: "Велосипед и самокат",
    shortDesc: "Правила для двухколёсного транспорта",
    illustration: BikeCrossingIllustration,
    content: [
      {
        subtitle: "Переход через зебру",
        text: "По пешеходному переходу нужно идти пешком, ведя велосипед или самокат рядом. Ехать по зебре верхом запрещено!"
      },
      {
        subtitle: "Где можно ездить",
        text: "До 14 лет на велосипеде можно ездить только по тротуарам, велодорожкам и во дворах. На проезжую часть выезжать нельзя."
      },
      {
        subtitle: "Защитное снаряжение",
        text: "Всегда надевай шлем при езде на велосипеде или самокате. Шлем защитит голову при падении."
      }
    ]
  },
  {
    id: "emergency",
    icon: AlertTriangle,
    title: "Экстренные ситуации",
    shortDesc: "Что делать при ДТП",
    content: [
      {
        subtitle: "Если стал свидетелем ДТП",
        text: "Не подходи близко к месту аварии. Позвони по номеру 112 и сообщи о происшествии. Назови адрес или ориентиры."
      },
      {
        subtitle: "Если пострадал сам",
        text: "Не вставай резко, если упал. Позови на помощь взрослых. Запомни номер машины, если водитель уехал."
      },
      {
        subtitle: "Номера экстренных служб",
        text: "112 — единый номер экстренных служб. 103 — скорая помощь. 102 — полиция. Эти номера работают даже без SIM-карты."
      }
    ]
  }
]

export function TheorySection() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section id="theory" className="px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Теория безопасности
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Изучи основные правила и стань грамотным пешеходом. 
            Нажми на тему, чтобы узнать больше.
          </p>
        </motion.div>

        <div className="space-y-4">
          {theoryTopics.map((topic, index) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <button
                onClick={() => setExpandedId(expandedId === topic.id ? null : topic.id)}
                className="w-full bg-card border border-border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <topic.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-foreground">
                      {topic.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {topic.shortDesc}
                    </p>
                  </div>
                  <ChevronDown 
                    className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${
                      expandedId === topic.id ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence>
                {expandedId === topic.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 py-6">
                      {/* Illustration */}
                      {topic.illustration && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.1 }}
                          className="mb-6 bg-secondary/30 rounded-2xl p-4 flex justify-center"
                        >
                          <topic.illustration className="w-full max-w-xs h-auto" />
                        </motion.div>
                      )}
                      
                      <div className="space-y-6">
                        {topic.content.map((section, sectionIndex) => (
                          <motion.div
                            key={sectionIndex}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: (sectionIndex + 1) * 0.1 }}
                            className="pl-16"
                          >
                            <h4 className="text-base font-semibold text-foreground mb-2">
                              {section.subtitle}
                            </h4>
                            <p className="text-muted-foreground leading-relaxed">
                              {section.text}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
