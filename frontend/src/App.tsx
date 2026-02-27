import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Brain, Sparkles, Users, Zap } from 'lucide-react'
import { PersonaDNAMap } from './features/persona-dna/PersonaDNAMap'
import { IdentityDrivenEditor } from './components/IdentityDrivenEditor'
import AdaptiveDashboard from './features/adaptive-intelligence/AdaptiveDashboard'
import { WorkflowToolsTab } from './features/workflow-tools/WorkflowToolsTab'
import { DistributionTab } from './features/distribution/DistributionTab'
import { ThemeToggle } from './components/ThemeToggle'
import { personaService } from './services/personaService'
import type { PersonaLayer } from '@backend/shared/persona.types'

function App() {
  const [selectedPersona, setSelectedPersona] = useState<PersonaLayer | null>(null)
  const [personas, setPersonas] = useState<PersonaLayer[]>([])
  const [activeTab, setActiveTab] = useState<'editor' | 'dna' | 'adaptive' | 'workflow' | 'distribution'>('editor')

  useEffect(() => {
    const loadPersonas = async () => {
      try {
        const personaList = await personaService.getPersonas()
        setPersonas(personaList)
        if (personaList.length > 0) {
          setSelectedPersona(personaList[0])
        }
      } catch (error) {
        console.error('Failed to load personas:', error)
      }
    }
    loadPersonas()
  }, [])

  const features = [
    {
      icon: Brain,
      title: 'Digital Soul Extraction',
      description: 'Multimodal analysis captures your authentic voice patterns',
    },
    {
      icon: Sparkles,
      title: 'Bharat Transcreation',
      description: 'Cultural metaphor replacement with the "Sixer Rule"',
    },
    {
      icon: Users,
      title: 'Audience Mirroring',
      description: 'Predict reactions across Tier-1 and Tier-2 demographics',
    },
    {
      icon: Zap,
      title: 'Voice Drift Detection',
      description: 'Maintain authenticity with real-time alignment scoring',
    },
  ]

  return (
    <div className="min-h-screen bg-theme-bg-primary transition-colors duration-200">
      {/* Header */}
      <header className="bg-theme-surface shadow-lg border-b-2 border-orange-500/20 sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <motion.div 
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-10 h-10 bg-gradient-to-br from-orange-500 to-green-500 rounded-xl flex items-center justify-center shadow-lg"
              >
                <Brain className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h1 className="text-xl font-display font-bold gradient-text">
                  PersonaVerse AI
                </h1>
                <p className="text-sm text-theme-text-secondary">Digital Identity System</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <div className="flex bg-theme-bg-tertiary rounded-xl p-1 shadow-md">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab('editor')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeTab === 'editor'
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md'
                      : 'text-theme-text-secondary hover:text-theme-text-primary hover:bg-theme-hover'
                  }`}
                >
                  Content Editor
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab('adaptive')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeTab === 'adaptive'
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md'
                      : 'text-theme-text-secondary hover:text-theme-text-primary hover:bg-theme-hover'
                  }`}
                >
                  Adaptive Intelligence
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab('workflow')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeTab === 'workflow'
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md'
                      : 'text-theme-text-secondary hover:text-theme-text-primary hover:bg-theme-hover'
                  }`}
                >
                  Workflow Tools
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab('distribution')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeTab === 'distribution'
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md'
                      : 'text-theme-text-secondary hover:text-theme-text-primary hover:bg-theme-hover'
                  }`}
                >
                  Content Calendar
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab('dna')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeTab === 'dna'
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md'
                      : 'text-theme-text-secondary hover:text-theme-text-primary hover:bg-theme-hover'
                  }`}
                >
                  DNA Analysis
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'editor' ? (
          <IdentityDrivenEditor />
        ) : activeTab === 'adaptive' ? (
          <AdaptiveDashboard />
        ) : activeTab === 'workflow' ? (
          <WorkflowToolsTab />
        ) : activeTab === 'distribution' ? (
          <DistributionTab />
        ) : (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-display font-bold text-theme-text-primary mb-2">
                Persona DNA Analysis
              </h2>
              <p className="text-theme-text-secondary">
                Deep dive into the linguistic and cultural fingerprints of each persona
              </p>
            </div>

            {/* Persona Selector for DNA View */}
            <div className="flex justify-center">
              <div className="flex bg-theme-surface rounded-lg p-1 shadow-sm border border-theme-border">
                {personas.map((persona) => (
                  <button
                    key={persona.id}
                    onClick={() => setSelectedPersona(persona)}
                    className={`px-6 py-3 rounded-md text-sm font-medium transition-all duration-200 ${
                      selectedPersona?.id === persona.id
                        ? 'bg-theme-primary text-white shadow-sm'
                        : 'text-theme-text-secondary hover:text-theme-text-primary hover:bg-theme-hover'
                    }`}
                  >
                    {persona.name}
                  </button>
                ))}
              </div>
            </div>

            {/* DNA Map */}
            {selectedPersona && (
              <PersonaDNAMap persona={selectedPersona} />
            )}
          </div>
        )}

        {/* Features Section */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-display font-bold text-theme-text-primary mb-4">
              AI for Bharat: Beyond Translation
            </h2>
            <p className="text-theme-text-secondary max-w-2xl mx-auto">
              PersonaVerse doesn't just translate—it transcreates. Experience authentic 
              digital identity that scales without losing your soul.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="card group cursor-pointer"
              >
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-14 h-14 bg-gradient-to-br from-orange-100 to-green-100 dark:from-orange-900/30 dark:to-green-900/30 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md group-hover:shadow-lg"
                >
                  <feature.icon className="w-7 h-7 text-orange-600 dark:text-orange-400" />
                </motion.div>
                <h3 className="font-semibold text-theme-text-primary mb-2 text-center group-hover:text-orange-600 transition-colors duration-300">{feature.title}</h3>
                <p className="text-sm text-theme-text-secondary text-center">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Demo Script Callout */}
        <div className="mt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-orange-50 via-orange-100/50 to-green-50 dark:from-orange-900/20 dark:via-orange-800/10 dark:to-green-900/20 rounded-2xl p-8 text-center border-2 border-orange-200 dark:border-orange-800 shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <h3 className="text-2xl font-display font-bold gradient-text mb-4">
              Experience the "Sixer Rule" Demo
            </h3>
            <p className="text-theme-text-secondary mb-6 max-w-2xl mx-auto">
              Try entering "We need to work hard to achieve our quarterly goals" and watch 
              how the Founder persona transforms it into authentic Bharat language with 
              cricket metaphors and cultural resonance.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 px-5 py-3 rounded-xl border-2 border-orange-300 dark:border-orange-700 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="w-3 h-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full animate-pulse"></div>
                <span className="text-theme-text-primary font-medium">Western → Indian metaphors</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 px-5 py-3 rounded-xl border-2 border-green-300 dark:border-green-700 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-green-600 rounded-full animate-pulse"></div>
                <span className="text-theme-text-primary font-medium">Authentic Hinglish integration</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 px-5 py-3 rounded-xl border-2 border-orange-300 dark:border-orange-700 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-green-400 rounded-full animate-pulse"></div>
                <span className="text-theme-text-primary font-medium">Cultural resonance scoring</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-theme-surface border-t border-theme-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-theme-text-secondary">
            <p className="mb-2">
              Built for <strong className="text-theme-text-primary">AI for Bharat Hackathon</strong> • Track 2: Digital Identity
            </p>
            <p className="text-sm">
              Powered by AWS Bedrock, Claude 4.5, and Amazon Nova • Mock Provider Active
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App