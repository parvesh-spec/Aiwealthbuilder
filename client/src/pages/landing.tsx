import { useState } from "react";
import { useLocation } from "wouter";
import { CountdownTimer } from "@/components/countdown-timer";
import { LiveCounter, RecentActivity, StatsDisplay } from "@/components/live-counter";
import { RegistrationForm } from "@/components/registration-form";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function Landing() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isCompleting, setIsCompleting] = useState(false);

  const handleRegistrationSuccess = async (registrationId: string) => {
    setIsCompleting(true);
    try {
      // For now, automatically complete registration (payment gateway will be added later)
      const response = await apiRequest("POST", "/api/complete-registration", {
        registrationId
      });
      
      const result = await response.json();
      
      toast({
        title: "Registration Successful! 🎉",
        description: "You've secured your seat for the AI Masterclass on August 17, 2025!",
      });

      // Show success state or redirect to confirmation page
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
    } catch (error: any) {
      toast({
        title: "Registration Error",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    } finally {
      setIsCompleting(false);
    }
  };

  return (
    <div className="bg-gray-50 font-sans text-dark">
      {/* Urgent Alert Banner */}
      <div className="bg-red-600 text-white text-center py-2 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-500 to-red-600 animate-pulse"></div>
        <p className="relative z-10 font-bold">
          🔥 LAST CHANCE: Only <span className="bg-yellow-400 text-red-800 px-2 py-1 rounded font-black">17 SEATS LEFT</span> for August 17 Session! 
        </p>
      </div>

      {/* Sticky CTA Button */}
      <div className="fixed bottom-4 right-4 z-50 md:hidden">
        <a href="#register" className="bg-primary text-white px-6 py-3 rounded-full font-bold text-sm shadow-lg hover:bg-orange-600 transition-all duration-300 animate-pulse">
          SECURE SEAT - ₹999 
        </a>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary via-blue-700 to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        
        <div className="container mx-auto px-4 py-16 relative z-10">
          {/* Company Logo/Brand */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">CampusForWisdom</h3>
            <p className="text-blue-200">Premier AI Education Platform</p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Main Message */}
              <div>
                {/* FOMO Alert */}
                <div className="mb-6 bg-red-600 px-4 py-2 rounded-lg border-2 border-yellow-400 animate-pulse">
                  <span className="text-yellow-400 font-bold text-sm uppercase tracking-wide">⚡ URGENT: Session Filling Fast!</span>
                </div>
                
                <h1 className="text-4xl lg:text-6xl font-black leading-tight mb-6">
                  Your Colleagues Are Getting 
                  <span className="text-yellow-400"> AI-Certified</span>
                  <br />
                  While You Wait!
                </h1>
                
                <div className="text-xl lg:text-2xl font-semibold mb-8 text-blue-100">
                  <p className="mb-4">🚨 <span className="text-red-300">Don't let them leave you behind!</span></p>
                  <p>Join <span className="text-accent font-bold">247+ professionals</span> already earning</p>
                  <p><span className="text-yellow-400 font-black text-3xl">₹8-12 Lakh/Month</span> with AI skills</p>
                </div>

                {/* Competitive Pressure */}
                <div className="bg-red-600 bg-opacity-20 border border-red-400 rounded-lg p-4 mb-6">
                  <p className="text-red-200 font-semibold mb-2">⚠️ Reality Check:</p>
                  <p className="text-white">While you're thinking about it, your batchmates from 2020 are already earning ₹15L+ with AI skills. Next appraisal cycle is just 6 months away!</p>
                </div>

                {/* Key Benefits */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-fire text-yellow-400 text-xl"></i>
                    <span className="text-lg">We built 50+ software solutions without coding</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-rocket text-yellow-400 text-xl"></i>
                    <span className="text-lg">Launch your AI agency before others catch up</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-trophy text-yellow-400 text-xl"></i>
                    <span className="text-lg">Join the top 1% who act fast on opportunities</span>
                  </div>
                </div>

                {/* Countdown Timer */}
                <div className="bg-black bg-opacity-30 rounded-lg p-4 mb-6 border border-yellow-400">
                  <p className="text-yellow-400 font-bold text-center mb-3">⏰ Session Starts In:</p>
                  <CountdownTimer targetDate="2025-08-17T10:00:00" className="text-white" />
                </div>

                {/* CTA Buttons */}
                <div className="space-y-4 mb-8">
                  <a href="#register" className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-lg font-black text-lg inline-block transition-all duration-300 shadow-lg transform hover:scale-105 border-2 border-white">
                    🚀 GRAB THE LAST SEATS - ₹999
                  </a>
                  <p className="text-sm text-blue-200">⚡ Limited Time • Your competitors are registering NOW!</p>
                </div>

                {/* Session Details */}
                <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4 border border-white border-opacity-20">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <i className="fas fa-calendar-alt text-2xl text-accent mb-2"></i>
                      <p className="font-bold">August 17, 2025</p>
                      <p className="text-sm text-blue-200">Live Session</p>
                    </div>
                    <div>
                      <i className="fas fa-clock text-2xl text-accent mb-2"></i>
                      <p className="font-bold">2-3 Hours</p>
                      <p className="text-sm text-blue-200">Interactive Learning</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Visual Element */}
              <div className="relative">
                {/* Professional AI developer working on multiple screens */}
                <img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&h=800" alt="AI software development professional" className="rounded-xl shadow-2xl w-full h-auto" />
                
                {/* Floating Stats */}
                <div className="absolute top-4 right-4">
                  <LiveCounter />
                </div>
                
                <div className="absolute bottom-4 left-4 bg-accent text-white px-4 py-2 rounded-lg shadow-lg">
                  <p className="text-sm font-semibold">Avg. Monthly Earnings</p>
                  <p className="text-xl font-bold">₹8.5 Lakh</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market Reality Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-8">
              <h2 className="text-3xl font-bold mb-4 text-red-800">⚠️ THE HARSH REALITY</h2>
              <p className="text-xl text-red-700 leading-relaxed font-semibold">
                Your colleagues are ALREADY building AI agencies while you're still deciding. 
                India's ₹8 billion AI market won't wait for you to catch up!
              </p>
            </div>
            
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6">
              <h3 className="text-2xl font-bold mb-4 text-yellow-800">Companies Are Hiring 3x Faster</h3>
              <p className="text-lg text-yellow-700">
                AI professionals are getting hired 3x faster than traditional developers. 
                Missing this wave means watching others get the promotions you deserve.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Before AI */}
            <div className="text-center p-6 border-2 border-red-200 rounded-lg bg-red-50">
              <div className="text-4xl mb-4">😰</div>
              <h3 className="text-xl font-bold text-red-800 mb-4">Before AI (Old Reality)</h3>
              <ul className="text-gray-700 space-y-2">
                <li>✗ Static websites only</li>
                <li>✗ Manual coding required</li>
                <li>✗ Limited earning potential</li>
                <li>✗ High development costs</li>
              </ul>
            </div>

            {/* Transformation Arrow */}
            <div className="hidden md:flex items-center justify-center">
              <i className="fas fa-arrow-right text-4xl text-primary"></i>
            </div>

            {/* After AI */}
            <div className="text-center p-6 border-2 border-accent border-opacity-30 rounded-lg bg-green-50">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-bold text-accent mb-4">With AI (New Reality)</h3>
              <ul className="text-gray-700 space-y-2">
                <li>✓ Full-stack applications</li>
                <li>✓ One prompt = Complete software</li>
                <li>✓ ₹10L+ monthly earnings</li>
                <li>✓ Zero coding knowledge needed</li>
              </ul>
            </div>
          </div>

          {/* Market Stats with Urgency */}
          <div className="grid md:grid-cols-3 gap-6 text-center mb-8">
            <div className="bg-red-100 p-6 rounded-lg border-2 border-red-300">
              <div className="text-4xl font-black text-red-600 mb-2">₹184B</div>
              <p className="text-red-800 font-bold">India AI Market by 2030</p>
              <p className="text-sm text-red-600 mt-2">Your slice is shrinking every day you wait!</p>
            </div>
            <div className="bg-yellow-100 p-6 rounded-lg border-2 border-yellow-400">
              <div className="text-4xl font-black text-yellow-600 mb-2">65%+</div>
              <p className="text-yellow-800 font-bold">Higher Profit Margins</p>
              <p className="text-sm text-yellow-600 mt-2">AI services vs traditional coding</p>
            </div>
            <div className="bg-green-100 p-6 rounded-lg border-2 border-green-400">
              <div className="text-4xl font-black text-green-600 mb-2">3x</div>
              <p className="text-green-800 font-bold">Faster Hiring Rate</p>
              <p className="text-sm text-green-600 mt-2">AI professionals are in massive demand</p>
            </div>
          </div>

          {/* Social Proof Counter */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-primary to-accent text-white px-8 py-4 rounded-lg inline-block shadow-lg">
              <p className="text-lg font-bold">🔥 <span className="text-yellow-300">247 professionals</span> have already joined this session</p>
              <p className="text-sm opacity-90">Don't be the one left behind in your circle!</p>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="bg-red-100 border border-red-400 rounded-lg p-6 mb-8">
              <h2 className="text-3xl font-bold mb-4 text-red-800">⏰ YOUR NEXT APPRAISAL IS IN 6 MONTHS</h2>
              <p className="text-xl text-red-700 font-semibold">
                While you hesitate, your colleagues are upgrading their skills. Don't let them get the promotion you deserve!
              </p>
            </div>
            
            <h3 className="text-2xl font-bold mb-4 text-dark">Join 247+ Smart Professionals Who Already Secured Their Seats</h3>
            <p className="text-lg text-gray-600">
              Learn the exact AI strategies that helped us build ₹50+ crore worth of software solutions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Learning Modules */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-primary">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary text-white rounded-full p-3 mt-1">
                    <i className="fas fa-brain text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">AI Fear to Opportunity Mindset</h3>
                    <p className="text-gray-600">Understand why most people fail to leverage AI and how to think differently</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-secondary">
                <div className="flex items-start space-x-4">
                  <div className="bg-secondary text-white rounded-full p-3 mt-1">
                    <i className="fas fa-robot text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Build AI Software Without Coding</h3>
                    <p className="text-gray-600">Step-by-step process to create complex applications using AI prompts</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-accent">
                <div className="flex items-start space-x-4">
                  <div className="bg-accent text-white rounded-full p-3 mt-1">
                    <i className="fas fa-rocket text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Launch Your AI Agency</h3>
                    <p className="text-gray-600">Business model, pricing strategies, and client acquisition methods</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-purple-500">
                <div className="flex items-start space-x-4">
                  <div className="bg-purple-500 text-white rounded-full p-3 mt-1">
                    <i className="fas fa-money-bill-wave text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Scale to ₹10 Lakh/Month</h3>
                    <p className="text-gray-600">Proven strategies to grow your AI software business rapidly</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Success Showcase Image */}
            <div className="relative">
              {/* AI technology and success visualization */}
              <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&h=800" alt="AI technology transformation success" className="rounded-xl shadow-xl w-full h-auto" />
              
              {/* Overlay Stats */}
              <div className="absolute inset-0 bg-black bg-opacity-50 rounded-xl flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-4xl font-bold mb-2">50+</div>
                  <p className="text-lg">AI Software Solutions Built</p>
                  <div className="text-3xl font-bold mt-4 mb-2 text-yellow-400">₹10L+</div>
                  <p className="text-lg">Monthly Revenue Achieved</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof & Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="bg-yellow-100 border-l-4 border-yellow-500 p-6 mb-8">
              <h2 className="text-3xl font-bold mb-4 text-yellow-800">⚡ While You're Reading This...</h2>
              <p className="text-xl text-yellow-700 font-semibold">
                3 more professionals just registered and moved ahead in the AI race. Don't let FOMO become regret!
              </p>
            </div>
            
            <h3 className="text-2xl font-bold mb-4 text-dark">Your Colleagues Are Already Getting Ahead</h3>
            <p className="text-lg text-gray-600">See how professionals from your industry transformed their careers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Testimonial 1 - Competitive Pressure */}
            <div className="bg-gradient-to-br from-red-50 to-red-100 p-8 rounded-xl shadow-lg border-2 border-red-200">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150" alt="Rohit Kumar success story" className="w-20 h-20 rounded-full mx-auto mb-4 object-cover" />
              <div className="text-center mb-4">
                <div className="flex justify-center mb-2">
                  <span className="text-yellow-400 text-xl">★★★★★</span>
                </div>
                <blockquote className="text-gray-700 italic mb-4 font-semibold">
                  "My TCS colleagues are still doing manual coding. I now earn MORE than my senior manager with AI!"
                </blockquote>
                <p className="font-bold text-dark">Rohit Kumar</p>
                <p className="text-sm text-gray-600">TCS Developer → AI Agency Owner</p>
                <p className="text-red-600 font-black text-lg">₹18L → ₹45L per year</p>
                <p className="text-xs text-red-500 mt-1">Registered 2 days ago</p>
              </div>
            </div>

            {/* Testimonial 2 - Career Transformation */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl shadow-lg border-2 border-green-200">
              <img src="https://images.unsplash.com/photo-1494790108755-2616b612b1e5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150" alt="Sneha Gupta success story" className="w-20 h-20 rounded-full mx-auto mb-4 object-cover" />
              <div className="text-center mb-4">
                <div className="flex justify-center mb-2">
                  <span className="text-yellow-400 text-xl">★★★★★</span>
                </div>
                <blockquote className="text-gray-700 italic mb-4 font-semibold">
                  "My husband said 'AI is just hype'. Now I earn 3x more than him! He's still applying for traditional jobs."
                </blockquote>
                <p className="font-bold text-dark">Sneha Gupta</p>
                <p className="text-sm text-gray-600">Housewife → AI Solutions Expert</p>
                <p className="text-accent font-black text-lg">₹0 → ₹28L per year</p>
                <p className="text-xs text-green-500 mt-1">Session completed yesterday</p>
              </div>
            </div>

            {/* Testimonial 3 - Student Success */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-xl shadow-lg border-2 border-purple-200">
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150" alt="Vikash Verma success story" className="w-20 h-20 rounded-full mx-auto mb-4 object-cover" />
              <div className="text-center mb-4">
                <div className="flex justify-center mb-2">
                  <span className="text-yellow-400 text-xl">★★★★★</span>
                </div>
                <blockquote className="text-gray-700 italic mb-4 font-semibold">
                  "My college friends are still doing internships for ₹5k. I'm building AI solutions and earning ₹80k monthly!"
                </blockquote>
                <p className="font-bold text-dark">Vikash Verma</p>
                <p className="text-sm text-gray-600">Engineering Student → AI Freelancer</p>
                <p className="text-purple-600 font-black text-lg">₹5k → ₹80k monthly</p>
                <p className="text-xs text-purple-500 mt-1">From last month's session</p>
              </div>
            </div>
          </div>

          {/* Real-time Activity Feed */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-bold text-center mb-6">Recent Activity</h3>
            <RecentActivity />
          </div>
        </div>
      </section>

      {/* About Instructor/Company */}
      <section className="py-16 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Company/Instructor Info */}
              <div>
                <div className="mb-8">
                  <h2 className="text-4xl font-bold mb-4">Meet CampusForWisdom</h2>
                  <p className="text-xl text-blue-200 mb-6">
                    India's premier AI education platform helping professionals 
                    transition into high-paying AI careers.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <i className="fas fa-graduation-cap text-2xl text-accent mt-1"></i>
                    <div>
                      <h3 className="text-lg font-bold mb-2">10,000+ Students Trained</h3>
                      <p className="text-blue-200">Across India in AI and emerging technologies</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <i className="fas fa-award text-2xl text-yellow-400 mt-1"></i>
                    <div>
                      <h3 className="text-lg font-bold mb-2">Industry Recognition</h3>
                      <p className="text-blue-200">Featured in leading tech publications and conferences</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <i className="fas fa-handshake text-2xl text-green-400 mt-1"></i>
                    <div>
                      <h3 className="text-lg font-bold mb-2">Corporate Partnerships</h3>
                      <p className="text-blue-200">Trusted by Fortune 500 companies for AI training</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-white bg-opacity-10 rounded-lg backdrop-blur-sm">
                  <h3 className="text-xl font-bold mb-4">Our Commitment</h3>
                  <p className="text-blue-100">
                    We believe in practical, results-driven education. Our proven methodologies 
                    have helped thousands transition into AI careers and build successful businesses.
                  </p>
                </div>
              </div>

              {/* Company Team/Office Image */}
              <div>
                {/* Modern office space with AI/tech professionals */}
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&h=800" alt="CampusForWisdom team and modern office space" className="rounded-xl shadow-2xl w-full h-auto" />
                
                {/* Achievement Badges */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-accent text-white p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold">5★</div>
                    <p className="text-sm">Student Rating</p>
                  </div>
                  <div className="bg-primary text-white p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold">95%</div>
                    <p className="text-sm">Success Rate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Registration */}
      <section id="register" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="bg-red-100 border-2 border-red-400 rounded-lg p-6 mb-8">
              <h2 className="text-4xl font-bold mb-4 text-red-800">🚨 FINAL WARNING!</h2>
              <p className="text-xl text-red-700 font-semibold">
                Your colleagues from TCS, Infosys, and Wipro are ALREADY registering for this session. 
                Don't be the one explaining to your boss why you missed the AI opportunity of 2025!
              </p>
            </div>
            
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-8">
              <p className="text-lg text-yellow-800 font-semibold">
                💡 Remember: Your next performance review is in 6 months. Will you be the one with new AI skills or still doing the same old work?
              </p>
            </div>
          </div>

          {/* Live Activity Feed */}
          <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-6 rounded-lg mb-8">
            <h3 className="text-2xl font-bold mb-4">🔥 LIVE REGISTRATIONS HAPPENING NOW!</h3>
            <div className="grid md:grid-cols-3 gap-4 text-center">
              <div className="bg-white bg-opacity-20 rounded-lg p-3">
                <div className="text-2xl font-bold">⏰</div>
                <p className="text-sm">Session starts in 4 days</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-3">
                <div className="text-2xl font-bold">🚀</div>
                <p className="text-sm">17 seats left only</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-3">
                <div className="text-2xl font-bold">👥</div>
                <p className="text-sm">247+ already registered</p>
              </div>
            </div>
          </div>

          <div className="max-w-2xl mx-auto">
            {/* Pricing Card */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 border-4 border-primary rounded-xl p-8 text-center relative overflow-hidden">
              {/* Popular Badge */}
              <div className="absolute top-0 right-0 bg-primary text-white px-6 py-2 rounded-bl-lg font-bold">
                🔥 MOST POPULAR
              </div>

              <div className="mb-8">
                <h3 className="text-3xl font-bold mb-4 text-dark">AI Masterclass - Live Session</h3>
                <p className="text-gray-600 mb-6">Complete knowledge transfer • No hidden costs • No upsells</p>
                
                {/* Price */}
                <div className="mb-6">
                  <div className="text-6xl font-black text-primary mb-2">₹999</div>
                  <p className="text-gray-500 line-through text-xl">Worth ₹25,000</p>
                  <p className="text-accent font-semibold">96% Discount - Limited Time!</p>
                </div>
              </div>

              {/* What's Included */}
              <div className="bg-white rounded-lg p-6 mb-8">
                <h4 className="text-xl font-bold mb-4 text-dark">What You Get:</h4>
                <div className="space-y-3 text-left">
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-check text-accent"></i>
                    <span>2-3 hours live interactive session</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-check text-accent"></i>
                    <span>Complete AI software building methodology</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-check text-accent"></i>
                    <span>Business model and pricing strategies</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-check text-accent"></i>
                    <span>Q&A session with industry experts</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-check text-accent"></i>
                    <span>Session recording for lifetime access</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-check text-accent"></i>
                    <span>Exclusive community access</span>
                  </div>
                </div>
              </div>

              {/* Registration Form */}
              <RegistrationForm onSuccess={handleRegistrationSuccess} />

              {/* Urgency Elements */}
              <StatsDisplay />
            </div>

            {/* Money Back Guarantee */}
            <div className="text-center mt-8">
              <div className="inline-block bg-green-100 border-2 border-accent rounded-lg p-4">
                <i className="fas fa-shield-alt text-2xl text-accent mb-2"></i>
                <p className="font-bold text-dark">100% Satisfaction Guarantee</p>
                <p className="text-gray-600 text-sm">Not satisfied? Get full refund within 7 days</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-orange-600 text-white text-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Don't Let Your Peers Get Ahead</h2>
            <p className="text-xl mb-8 text-orange-100">
              While you're thinking, they're already building their AI software empire. 
              The opportunity window is closing fast.
            </p>
            
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-8 mb-8">
              <h3 className="text-2xl font-bold mb-4">🚨 Last Chance Warning</h3>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold mb-2">2025</div>
                  <p className="text-orange-200">The AI Transformation Year</p>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">₹10L+</div>
                  <p className="text-orange-200">Monthly Earning Potential</p>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">17</div>
                  <p className="text-orange-200">Seats Remaining</p>
                </div>
              </div>
            </div>

            <a href="#register" className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg inline-block transition-all duration-300 shadow-lg transform hover:scale-105">
              🔥 Yes, I Want to Transform My Career
            </a>
            
            <p className="mt-4 text-orange-200">Registration closes in hours, not days!</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-4">
            <h3 className="text-xl font-bold mb-2">CampusForWisdom</h3>
            <p className="text-gray-400">Empowering professionals with AI skills for the future</p>
          </div>
          <div className="flex justify-center space-x-6 mb-4">
            <a href="#" className="text-gray-400 hover:text-white"><i className="fab fa-facebook text-xl"></i></a>
            <a href="#" className="text-gray-400 hover:text-white"><i className="fab fa-twitter text-xl"></i></a>
            <a href="#" className="text-gray-400 hover:text-white"><i className="fab fa-linkedin text-xl"></i></a>
            <a href="#" className="text-gray-400 hover:text-white"><i className="fab fa-youtube text-xl"></i></a>
          </div>
          <div className="border-t border-gray-700 pt-4">
            <p className="text-gray-400 text-sm">© 2025 CampusForWisdom. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
