import Card from './components/card'
import Head from './components/head'
const App = () => {

  const properties = [
  {
    "id": 1,
    "title": "Luxury Beach Villa",
    "img": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80",
    "desc": "NRIs who want to buy a property in India should be aware of certain legal provisions related to the purchase or ownership of immovable property in India under the Foreign Exchange Management Act (FEMA).",
    "btn": "View Property"
  },
  {
    "id": 2,
    "title": "Elevated Privacy Bungalow",
    "img": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    "desc": "Elevated squarish plot with lotsa privacy and greenery. Call to view! Build your Dream Home 22m Wide Frontage. Lotsa greenery and privacy. 1Km Bukit Panjang Primary / CHIJ Our Lady Queen of Peace. Walk to Cashew / Pending LRT. International School – The Perse. GESS.",
    "btn": "View Property"
  },
  {
    "id": 3,
    "title": "Coastal Cul-de-Sac Home",
    "img": "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80",
    "desc": "Just 0.6 miles from the Intracoastal Waterway and Scott's Hill Marina, this beautifully maintained home is nestled within a quiet 9-home cul-de-sac community surrounded by mature trees, offering a peaceful setting while remaining close to Wilmington, area beaches.",
    "btn": "View Property"
  },
  {
    "id": 4,
    "title": "Modern Glass Villa",
    "img": "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80",
    "desc": "A stunning contemporary villa featuring floor-to-ceiling glass walls, a heated infinity pool, and lush landscaped gardens. Situated in an exclusive gated community with 24/7 security and concierge services.",
    "btn": "View Property"
  },
  {
    "id": 5,
    "title": "Hillside Retreat",
    "img": "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80",
    "desc": "Perched on a scenic hillside with panoramic valley views, this four-bedroom retreat offers a private pool, home theatre, and wraparound deck — ideal for families seeking tranquility without sacrificing accessibility.",
    "btn": "View Property"
  },
  {
    "id": 6,
    "title": "Downtown Penthouse",
    "img": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80",
    "desc": "Sky-high living in the heart of the city. This 2,600 sq ft penthouse boasts 360° skyline views, a private rooftop terrace, chef's kitchen, and direct elevator access. Two dedicated parking bays included.",
    "btn": "View Property"
  },
  {
    "id": 7,
    "title": "Riverside Cottage",
    "img": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    "desc": "A charming 2-bedroom riverside cottage tucked among heritage oaks. Lovingly restored original features including exposed brick, timber beams, and an original fireplace make this a rare find in today's market.",
    "btn": "View Property"
  },
  {
    "id": 8,
    "title": "Desert Hacienda",
    "img": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    "desc": "Adobe-style hacienda set on 1.2 acres of Sonoran Desert landscape. Features include a resort-style pool, outdoor kitchen with pizza oven, and a separate guesthouse — all within minutes of world-class golf courses.",
    "btn": "View Property"
  },
  {
    "id": 9,
    "title": "Garden Townhouse",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    "desc": "A beautifully appointed 3-bedroom townhouse with a private walled garden and rooftop terrace. Located in a sought-after neighbourhood with excellent schools, cafes, and transport links on the doorstep.",
    "btn": "View Property"
  },
  {
    "id": 10,
    "title": "Lakefront Estate",
    "img": "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=600&q=80",
    "desc": "An exceptional 5-bedroom lakefront estate offering private dock access, a heated outdoor pool, and expansive entertainment spaces. A rare opportunity to own one of the last remaining undivided lakeside parcels.",
    "btn": "View Property"
  },
  {
    "id": 11,
    "title": "Suburban Family Home",
    "img": "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=600&q=80",
    "desc": "Spacious 4-bedroom family home in a top-ranked school district. Features an open-plan kitchen, formal dining, double garage, and a large backyard with a covered patio — move-in ready and beautifully presented.",
    "btn": "View Property"
  },
  {
    "id": 12,
    "title": "Colonial Heritage Home",
    "img": "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=600&q=80",
    "desc": "A grand 6-bedroom colonial estate with original hardwood floors, soaring ceilings, and period-correct millwork. Set on half an acre in a historic district, this home blends timeless architecture with modern conveniences.",
    "btn": "View Property"
  }
];

  return (
    <>
      <Head/>
      <div className='parent'>   
        {properties.map((e, idx)=>(  
          <div key={idx}>
            <Card 
            src ={e.img} 
            id = {e.id} 
            name = {e.title} 
            det = {e.desc} 
            btn = {e.btn} 
            />
          </div>        
        ))}
      </div>
    </>
  )
}

export default App
