import React from 'react';

function AboutUs() {
  return (
    <div className="bg-gradient-to-r from-yellow-300 to-yellow-100 py-12 px-4">
      
      <div className="flex flex-col md:flex-row justify-around items-center gap-8 mb-16">
        <div className="md:w-1/2">
          <h1 className="font-bold text-3xl text-center mb-4">We Work Together</h1>
          <p className="text-center md:text-left">
            At Basti Ki Pathshala Foundation, collaboration is at the heart of everything we do. Under the banner of ‘We Work Together,’ we embrace the power of unity, recognizing that real change comes from collective action. Our dedicated team, passionate volunteers, generous donors, and supportive community members all play integral roles in our mission to break the barriers of education in underserved communities. Together, we strive towards a common goal: to empower every child with the opportunity to thrive. Through shared vision, shared values, and shared effort, we pave the way for a brighter, more inclusive future for all.
          </p>
        </div>
        <div>
          <img src="" alt="We Work Together" className="w-72 h-72 object-cover rounded" />
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-around items-center gap-8 mb-16">
        <div className="md:w-1/2 md:order-2">
          <h1 className="font-bold text-3xl text-center mb-4">Our Mission</h1>
          <p className="text-center md:text-left">
            At Basti Ki Pathshala Foundation, our mission is clear: to break the barriers of education in underserved communities. We are dedicated to providing quality education to children living in slum areas, ensuring that every child has the opportunity to thrive and succeed. Our goal is to create a nurturing learning environment where every child can access the tools, resources, and support they need to unlock their full potential. Through innovative teaching methods, community engagement, and strategic partnerships, we empower children with the knowledge and skills necessary to build a brighter future for themselves and their communities.
          </p>
        </div>
        <div className="md:order-1">
          <img src="" alt="Our Mission" className="w-72 h-72 object-cover rounded" />
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-around items-center gap-8">
        <div className="md:w-1/2">
          <h1 className="font-bold text-3xl text-center mb-4">Our Story</h1>
          <p className="text-center md:text-left">
            Basti Ki Pathshala Foundation began with a simple yet powerful vision: to transform the lives of children living in slum areas through education. Founded under the Indian Societies Act of 1860, our journey started with a deep-seated belief in the potential of every child, regardless of their circumstances.
    
           <br/><br/> It all began when Sunita, inspired by their own experiences and driven by a passion for social justice, embarked on a mission to address the educational inequalities prevalent in underserved communities. Armed with determination and fueled by compassion, they rallied a team of like-minded individuals who shared their vision of a brighter, more equitable future.

           <br/><br/> From humble beginnings, our organization has grown into a beacon of hope, touching the lives of countless children and families along the way. Each milestone achieved, each barrier overcome, has only strengthened our resolve to continue our mission of empowerment and transformation.

           <br/><br/> Through the years, we’ve witnessed the transformative power of education firsthand. We’ve seen shy, uncertain children blossom into confident, capable individuals, equipped with the knowledge and skills to pursue their dreams. We’ve seen communities come together, united by a shared commitment to the betterment of their children’s future.

            <br/><br/>As we reflect on our journey, we are filled with gratitude for the unwavering support of our volunteers, donors, partners, and the communities we serve. Together, we have achieved so much, yet we know that our work is far from over.

           <br/><br/> Our story is still being written, with each chapter filled with hope, resilience, and determination. As we look towards the future, we remain steadfast in our mission to break down barriers, uplift communities, and create a world where every child has the opportunity to thrive.
          </p>
        </div>
        <div>
          <img src="" alt="Our Story" className="w-72 h-72 object-cover rounded" />
        </div>
      </div>

    </div>
  );
}

export default AboutUs;
