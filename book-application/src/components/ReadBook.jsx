import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import Navbar from './Navbar'
import Footer from './Footer'

const contents = {
  'Train to Pakistan': {
    author: 'Khushwant Singh',
    pages: [
      "The summer of 1947 was not like other summers. Even the weather seemed to know that something terrible was about to happen. The sky over Mano Majra remained clear and blue, but the air felt heavy, as if it were waiting for a storm. Mano Majra was a small village on the border of India and Pakistan. It was a peaceful place where Sikhs and Muslims had lived together for hundreds of years. They shared the same fields, drank from the same well, and celebrated each other's festivals.",
      "The village had a small railway station. Every day, the mail train passed through at noon, blowing its whistle loudly. The sound of the train was like the heartbeat of Mano Majra. Juggut Singh was the tallest and strongest man in the village. His father was a Sikh farmer, but Juggut had fallen into bad company.",
      "Iqbal was a young man from Lahore. He had studied in England and returned to India with big dreams. He wanted to help the poor farmers and fight against the British. But the world was changing too fast. The British were leaving, and India was being divided into two countries.",
      "One morning, the villagers woke up to terrible news. A train had arrived at the station during the night. It was a ghost train filled with dead bodies. The train had come from Pakistan, and the dead were all Hindus and Sikhs. The village was shocked. Never had they seen such violence.",
      "The police came to investigate. They were British officers who did not care about Indian lives. They arrested Iqbal and Juggut Singh without any proof. In prison, Juggut and Iqbal talked. Juggut was illiterate but wise. Iqbal was educated but naive.",
      "Meanwhile, outside the prison, the village was changing. Religious leaders came from the town. They told the Sikhs that Muslims were their enemies. The peaceful villagers began to feel anger in their hearts. The Muslim families in Mano Majra were afraid.",
      "The government announced that all Muslims must leave Mano Majra. They would be sent to Pakistan on a special train. Noor Mohammed was the Imam of the village mosque. He had prayed in Mano Majra for fifty years. Now he was being told to leave his home forever.",
      "Juggut's mother went to the Imam's house with a basket of food. 'You have been our neighbor for so long,' she said. 'I don't care what the others say. You are a good man.' The Imam's eyes filled with tears. 'May Allah bless you,' he said.",
      "The night before the Muslim train was to leave, Juggut escaped from prison. He knew about the plan to attack the train. He knew that hundreds of innocent people would die. He also knew that the girl he loved, Nooran, was on that train.",
      "Juggut went to meet his mother. 'I am going to do something dangerous,' he told her. His mother looked at him with fear and pride. 'You are my son,' she said. 'You have always had a good heart.'",
      "At midnight, the gang of killers arrived at Mano Majra. There were about fifty men, armed with swords, knives, and guns. They told the Sikh villagers that this was their chance for revenge. Some villagers joined them. Others watched in silence.",
      "The train was waiting at the station. Inside, hundreds of Muslim families huddled together in fear. The women held their children close. Nooran sat by the window, looking at the village where she had grown up. She thought about Juggut.",
      "The gang leader gave the signal. The attackers moved toward the train. But then they saw something that stopped them. On the railway bridge ahead, a giant figure was standing. It was Juggut Singh. He had climbed onto the bridge with a heavy chain.",
      "The train began to move. The gang leader ordered his men to cut the chain and kill Juggut. Juggut held on with all his strength. Bullets hit his body. Swords cut his arms. But he did not let go. As the train passed under the bridge, Juggut looked down. He saw Nooran.",
      "The sun rose over Mano Majra. The village was quiet. The new train had crossed the border safely. But Juggut Singh lay dead on the railway bridge, still holding the chain in his bloody hands. Iqbal was released from prison the next day. He thought about Juggut, the illiterate villager who had understood love and sacrifice better than any educated man."
    ]
  },
  'Malgudi Days': {
    author: 'R.K. Narayan',
    pages: [
      "In the heart of South India, there was a small town called Malgudi. It was not a famous place. But for the people who lived there, Malgudi was the whole world. This is a story about Swami, a ten-year-old boy who lived in Malgudi. Swami was not a brave boy.",
      "Mr. Samuel was a large man with a thick mustache. He carried a cane and was not afraid to use it. Swami's best friend was Mani. Mani was the strongest boy in the class. He carried a wooden club to school.",
      "One day, a new boy came to school. His name was Rajam. He was the son of the police superintendent, and he spoke English like a British officer. Swami and Mani decided to teach Rajam a lesson. But Rajam was too clever.",
      "Rajam smiled and invited them to his house for a feast. He had cakes, chocolates, and lemonade. That is how Swami, Mani, and Rajam became the Three Musketeers of Malgudi. They formed a cricket club called the Malgudi Cricket Club.",
      "The boys practiced every evening on the grounds near the river. They were terrible players. But they had more fun than any professional cricket team. Swami's father was a lawyer. He was a strict man who believed that education was the most important thing.",
      "Every evening, he made Swami sit at his desk and study for three hours. Swami hated these study sessions. One night, Swami decided to run away from home. He packed a small bag with two bananas and a piece of bread.",
      "The forest was dark and scary. Swami heard strange noises. He walked for ten minutes, then sat down under a tree and began to cry. At midnight, a search party found him. His father was furious. His mother was crying.",
      "The biggest event in Malgudi was the arrival of the circus. Swami fell in love with the tiger. It was a huge animal with orange fur and black stripes. Swami dreamed of becoming a tiger trainer when he grew up.",
      "The school had an annual examination. Swami was terrified. He had not studied properly all year. When the exam results came, Swami had failed three subjects. His father was so angry that he did not speak to Swami for three days.",
      "Swami was sent to a boarding school in another town. He cried when he left Malgudi. The boarding school was terrible. The food was bad, the beds were hard, and the teachers were stricter than Mr. Samuel.",
      "One day, Swami could not take it anymore. He climbed over the school wall and ran away. He walked for miles until he reached the railway station. The ticket collector found him. Swami told him his whole story. The ticket collector was a kind man. He bought Swami a ticket.",
      "When Swami reached Malgudi, it was raining. The streets were muddy, the river was full, and everything looked more beautiful than he remembered. His mother cried with joy. Mani and Rajam came running to see him.",
      "Years passed. Swami grew up. He went to college, got a job, and started a family. But he never forgot Malgudi. Every summer, he took his own children to visit the small town. He showed them the cricket ground where the MCC had played.",
      "He took them to the river where he had tried to run away. He introduced them to Mani, who was now a big businessman, and Rajam, who worked for the government. And every time he visited, Swami would sit by the river in the evening and remember the boy he used to be.",
      "Swami had learned that the world was larger than Malgudi. But no place in the world was as magical as that small town with its railway station, its temple, and its river full of stories. Malgudi was not just a place. It was a feeling - the feeling of being home."
    ]
  },
  'Wings of Fire': {
    author: 'A.P.J. Abdul Kalam',
    pages: [
      "I was born on October 15, 1931, in the island town of Rameswaram, in Tamil Nadu. My father, Jainulabdeen, was a boat owner who ferried pilgrims. Rameswaram was a holy place. Every day, thousands of pilgrims came to bathe in the sea and pray at the Ramanathaswamy temple.",
      "My father was a wise and generous man. He had very little formal education, but he understood the secrets of life better than any professor. He taught me that hard work and kindness were more important than wealth.",
      "I was not a brilliant student. I was average in most subjects. But I loved mathematics and physics. My science teacher, Sivasubramania Iyer, saw something in me that others did not see. One day, he took me to his house for dinner.",
      "After finishing school, I went to Saint Joseph's College in Tiruchirappalli. It was a big city, and I was a small-town boy. My dream was to become a pilot. I applied for admission to the Indian Air Force. I passed all the tests. But in the final interview, I was rejected.",
      "I came ninth, and only eight candidates were selected. I was heartbroken. I decided not to give up. If I could not fly planes, I would build rockets. I would reach the sky in a different way.",
      "In Bangalore, I met Professor Satish Dhawan. He was the greatest scientist in India, and he became my mentor. I worked on India's first satellite launch vehicle, SLV-3. It was a difficult project. We had no money, no technology, no support from other countries.",
      "The first launch of SLV-3 failed. The satellite fell into the Bay of Bengal. The whole country laughed at us. Professor Dhawan took responsibility. He stood before the press and said, 'I take full responsibility. But we will not give up.'",
      "A year later, we launched again. This time, the satellite went into orbit perfectly. India had become a space power. Professor Dhawan hugged me and said, 'This is your victory, Kalam.' I was asked to lead India's missile program.",
      "The work was secret and dangerous. We tested missiles in the deserts of Rajasthan. Sometimes the missiles failed. Sometimes they exploded on the launch pad. But slowly, we learned. And one day, India had missiles that could reach any target in the world.",
      "I traveled all over India, visiting schools and colleges. I wanted to inspire young people to become scientists and engineers. Children would ask me, 'What is the secret of success?' I would say, 'Dream, dream, dream.'",
      "In 2002, I was elected President of India. It was the greatest honor of my life. A scientist, a teacher, a Muslim - becoming the head of the world's largest democracy. As President, I met millions of people.",
      "One day, a small girl came to meet me at the Rashtrapati Bhavan. She said, 'Sir, I want to become a scientist like you. But my parents say that girls cannot be scientists.' I looked into her eyes and said, 'Tell your parents that a girl can do anything she wants.'",
      "I retired from the presidency in 2007. I wanted to continue teaching. I became a visiting professor at several universities. I wrote books. My favorite place was still Rameswaram. Every year, on my birthday, I would go back to Mosque Street.",
      "On July 27, 2015, I was giving a lecture at the Indian Institute of Management in Shillong. As I spoke about my vision for India in 2020, I felt a sharp pain in my chest. I collapsed on the stage. I died as I had lived - working, teaching, inspiring.",
      "If you are reading this, know that you have the power to change the world. You may be poor. You may be alone. You may face obstacles that seem impossible to overcome. Dream big. Work hard. Stay humble. Jai Hind."
    ]
  },
  'The God of Small Things': {
    author: 'Arundhati Roy',
    pages: [
      "In the town of Ayemenem, in the state of Kerala, there lived a family that was falling apart. The house was called Paradise Pickles and Preserves. The family had two children - Estha and Rahel. They were twins, seven years old, and they shared a special connection.",
      "Their mother was Ammu. She was a beautiful woman with dark eyes and straight black hair. But she was unlucky in love. Baby Kochamma was a bitter old woman. She had loved a priest when she was young, but he had rejected her.",
      "Chacko was Ammu's brother. He had studied at Oxford and called himself an intellectual. He wore white clothes, smoked cigarettes, and talked about Marxism. But in reality, he was lazy. Chacko had a daughter named Sophie Mol.",
      "The whole family was excited about Sophie Mol's visit. Baby Kochamma cleaned the guest room. Ammu bought new curtains. The twins prepared to meet their cousin from England. When Sophie Mol arrived, she was a thin, serious-looking girl with brown hair and freckles.",
      "The twins tried to befriend Sophie Mol, but she preferred to play alone. She had brought toys from England. One day, the three children went to the river. It was a forbidden place. Their mothers had told them never to go near the water.",
      "Velutha was a young man who worked at the pickle factory. He was a Paravan, which meant he was an untouchable. But Velutha was different. He was handsome, intelligent, and skilled with his hands. The twins loved him.",
      "Ammu and Velutha fell in love. It was a dangerous love, forbidden by society and by the laws of the caste system. But in a small town, secrets do not stay hidden for long. Baby Kochamma saw them together. She told the police.",
      "The police came for Velutha at night. They found him sleeping in his hut near the river. They beat him with their sticks until his bones broke. Velutha died that night. He died not because he had committed a crime, but because he had loved someone from a higher caste.",
      "Sophie Mol drowned in the river. It was an accident. The twins tried to save her, but they were too small. The family blamed Ammu. They said that her affair with Velutha had brought shame to the family. They sent her away to a distant town.",
      "Estha and Rahel were separated. Estha was sent to live with his father in Calcutta. Rahel stayed with her grandmother in Ayemenem. They grew up without each other. Years later, Rahel returned to Ayemenem.",
      "Estha had returned too. He was a silent man who never spoke. Something had broken inside him when he was a child, and it had never healed. When the twins saw each other again, they did not need words.",
      "The God of Small Things is not just a story about one family. It is a story about India - about caste, about class, about the rules that people make and the hearts that break. It is about the small things that matter most.",
      "In Kerala, the monsoon rains come every year. They wash away the dust and make everything green again. But some things cannot be washed away. Ammu died alone in a cheap hotel room. She was thirty-one years old.",
      "Baby Kochamma lived to be very old. She watched television all day and drank too much tea. She never admitted that she had destroyed the people she claimed to love. But the river remained.",
      "In the end, Estha and Rahel sit by the river where everything changed. The water hyacinths still float on the surface. The birds still sing in the trees. And somewhere, in the small things that survive, there is a kind of hope - fragile, imperfect, but real."
    ]
  },
  'The White Tiger': {
    author: 'Aravind Adiga',
    pages: [
      "My name is Balram Halwai. I was born in a village called Laxmangarh, in the district of Gaya, in the state of Bihar. My family was so poor that we did not have a name. My father was a rickshaw puller. My mother died when I was young. I was the smartest boy in the village school.",
      "The Stork was the richest man in Laxmangarh. He owned the land, the river, the temple, and the school. Everyone in the village worked for him or owed him money. The Stork had two sons - Mukesh and Ashok. Ashok had studied in America.",
      "I became Ashok's driver. I moved to Delhi with him and his wife Pinky Madam. They lived in a big apartment and spent money on foreign whiskey. I slept in the basement, near the car. I washed the car every day. But inside, I was planning my escape.",
      "In Delhi, I saw things that opened my eyes. I saw how rich people lived. I saw how poor people were treated. I saw that India had two worlds - the Light and the Darkness. The Light was where the rich lived. The Darkness was where people like me lived.",
      "Pinky Madam was unhappy. She hated India. One night, she got drunk and made Ashok drive the car. She hit something on the road. We stopped the car and looked back. A child was lying on the road, bleeding.",
      "The police came the next morning. But they did not care about the dead child. They wanted a bribe. The Stork's family had connections. They paid the police, and the case disappeared. I realized something that night. In India, a rich man's life is worth everything.",
      "I began to steal from Ashok. Small amounts at first. Then larger amounts. I learned how to fake bills, how to lie about repairs. I saved every rupee. I opened a bank account under a false name. I was building my future.",
      "Ashok trusted me completely. He told me his secrets. He told me about his fights with Pinky Madam. He treated me like a friend, not a servant. But I knew the truth. To him, I was just a driver.",
      "Pinky Madam left Ashok and went back to America. Ashok became sad and lonely. He started drinking more. I drove him everywhere. I watched him destroy himself. And I kept stealing his money.",
      "One day, Ashok told me that he was going to Bangalore. He said that he wanted to start a new life. He asked me to come with him. I agreed. But I had a different plan. I knew that Ashok was carrying a large amount of cash.",
      "On the way to Bangalore, I stopped the car near a deserted road. I hit Ashok on the head with a whiskey bottle. I stabbed him with a broken piece of glass. I took the money. I left his body on the side of the road. I drove to Bangalore. I started a new life.",
      "In Bangalore, I became an entrepreneur. I started a taxi company. I paid bribes to the police and the politicians. I became rich. I hired drivers from my village. I told myself that I was different from the Stork's family.",
      "But deep inside, I knew the truth. I was a murderer. I had killed a man who trusted me. I had stolen his money. The White Tiger is not a hero. He is a villain. But he is a villain created by a system that makes villains of poor men.",
      "I am writing this letter to the Chinese Premier. He is coming to visit India. I want him to know the truth about my country. India is not just temples and yoga. India is also corruption and inequality.",
      "I have everything now - money, power, respect. But I have lost my family. I have lost my village. I have lost the simple honesty that I once had. The white tiger is a rare animal. It is beautiful, but it is dangerous. It lives alone. This is the fate of every poor man who dares to dream."
    ]
  }
}

const defaultContent = () => ({
  author: 'Indian Author',
  pages: Array(10).fill("This is a wonderful story from India. Once upon a time, in a small village near the river, there lived a kind old man. He was known for his wisdom and generosity. Every day, children from the village would come to him to hear stories about brave kings, wise ministers, and magical lands. One day, a traveller came to the village. He was tired and hungry. The old man welcomed him into his home and gave him food and water. The traveller was very grateful. He said, 'You have shown me the true spirit of India - Atithi Devo Bhava - the guest is God.'")
})

function ReadBook() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [purchased, setPurchased] = useState(false)
  const [checking, setChecking] = useState(true)
  const [page, setPage] = useState(0)

  useEffect(() => {
    axios.get(`http://localhost:4000/api/books/${id}`)
      .then(res => setBook(res.data))
      .catch(console.log)
      .finally(() => setLoading(false))
  }, [id])

  useEffect(() => {
    if (!isAuthenticated) {
      setChecking(false)
      return
    }
    axios.get(`http://localhost:4000/api/purchase/check/${id}`)
      .then(res => setPurchased(res.data.purchased))
      .catch(console.log)
      .finally(() => setChecking(false))
  }, [id, isAuthenticated])

  const buy = () => {
    if (!isAuthenticated) return alert('Please login first')
    axios.post('http://localhost:4000/api/purchase/buy', { bookId: id })
      .then(() => { setPurchased(true); alert('Book purchased successfully!') })
      .catch(() => alert('Purchase failed'))
  }

  if (loading || checking) {
    return (
      <>
        <Navbar />
        <div className="pt-24 min-h-screen flex items-center justify-center">
          <p className="text-xl">Loading...</p>
        </div>
        <Footer />
      </>
    )
  }

  if (!book) {
    return (
      <>
        <Navbar />
        <div className="pt-24 min-h-screen flex flex-col items-center justify-center">
          <h1 className="text-3xl font-bold mb-4">Book Not Found</h1>
          <button className="btn btn-primary" onClick={() => navigate(-1)}>Go Back</button>
        </div>
        <Footer />
      </>
    )
  }

  const isFree = book.category === 'free'
  const data = contents[book.bookName] || defaultContent()
  const total = data.pages.length
  const canRead = isFree || purchased
  const showBuy = !canRead && page >= 3

  return (
    <>
      <Navbar />
      <div className="pt-20 pb-10 min-h-screen bg-amber-50">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8 border-b pb-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{book.bookName}</h1>
              <p className="text-gray-600">{book.title}</p>
              <p className="text-sm text-gray-500 mt-1">by {data.author}</p>
              <p className="text-xs text-gray-400 mt-2">Page {page + 1} of {total}</p>
            </div>

            <div className={`prose max-w-none leading-loose text-gray-800 text-lg ${showBuy ? 'blur-sm pointer-events-none select-none' : ''}`}>
              {data.pages[page]}
            </div>

            {showBuy && (
              <div className="mt-8 p-6 bg-linear-to-r from-orange-100 to-amber-100 rounded-xl text-center border-2 border-orange-300">
                <p className="text-xl font-bold text-orange-800 mb-2">Preview Ended</p>
                <p className="text-gray-700 mb-4">You have read 3 pages. Buy this book to read all {total} pages.</p>
                <p className="text-2xl font-bold text-primary mb-4">₹{book.price}</p>
                <div className="flex gap-3 justify-center">
                  <button className="btn btn-primary" onClick={buy}>Buy Now</button>
                  <button className="btn btn-outline" onClick={() => navigate('/course')}>Browse More</button>
                </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t flex justify-between items-center">
              <button className="btn btn-sm btn-outline" onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}>Previous</button>
              <span className="text-sm text-gray-500">Page {page + 1} of {total}</span>
              <button className="btn btn-sm btn-outline" onClick={() => setPage(p => Math.min(total - 1, p + 1))} disabled={page === total - 1 || showBuy}>Next</button>
            </div>

            <div className="mt-4 text-center">
              <button className="btn btn-ghost btn-sm text-black" onClick={() => navigate(-1)}>Go Back</button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default ReadBook
