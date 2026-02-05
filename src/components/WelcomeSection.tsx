import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MapPin, Search, Star, Users, Zap } from "lucide-react";
import { useTranslation } from "react-i18next";

interface UserConfig {
  currency?: string;
}

interface WelcomeSectionProps {
  onNavigate: (view: 'home' | 'search' | 'worker' | 'client') => void;
  userConfig: UserConfig;
}

const WelcomeSection = ({ onNavigate, userConfig }: WelcomeSectionProps) => {
  const { t } = useTranslation();
  const completedJobs = 0;
  const totalFreeJobs = 1000;
  const remainingJobs = totalFreeJobs - completedJobs;
  const progressPercentage = (completedJobs / totalFreeJobs) * 100;

  const getCurrencySymbol = () => {
    const symbols: {[key: string]: string} = { 'PEN': 'S/', 'USD': '$', 'EUR': '€', 'COP': '$', 'MXN': '$', 'ARS': '$' };
    return symbols[userConfig?.currency] || '$';
  };

  const getProgressMessage = () => {
    if (progressPercentage < 50) return t('welcome.progress_message_many');
    if (progressPercentage < 75) return t('welcome.progress_message_few');
    if (progressPercentage < 90) return t('welcome.progress_message_last');
    return t('welcome.progress_message_very_few');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-6xl font-temporal text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text mb-4 drop-shadow-sm">
          {t('welcome.title')}
        </h1>
        <p className="text-xl text-gray-600 mb-8 font-medium">
          {t('welcome.subtitle')}
        </p>
        <div className="flex items-center justify-center gap-2 text-blue-600">
          <MapPin className="w-5 h-5" />
          <span className="text-sm font-medium">
            {t('welcome.location_info', { symbol: getCurrencySymbol(), currency: userConfig?.currency })}
          </span>
        </div>
      </div>

      <Card className="max-w-2xl mx-auto mb-8 border-2 border-gradient-to-r from-green-200 to-blue-200 bg-gradient-to-r from-green-50 via-blue-50 to-purple-50">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Zap className="w-6 h-6 text-yellow-500" />
              <h2 className="text-2xl font-bold text-gray-900">{t('welcome.launch_special')}</h2>
              <Zap className="w-6 h-6 text-yellow-500" />
            </div>
            <div className="space-y-2">
              <p className="text-lg font-semibold text-gray-800">
                {t('welcome.free_jobs_promo')}
              </p>
              <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
                <span>{t('welcome.completed')}: <strong className="text-blue-600">{completedJobs}</strong></span>
                <span>•</span>
                <span>{t('welcome.remaining')}: <strong className="text-green-600">{remainingJobs}</strong></span>
                <span>•</span>
                <span>{t('welcome.total')}: <strong>{totalFreeJobs}</strong></span>
              </div>
            </div>
            <div className="space-y-2">
              <Progress value={progressPercentage} className="w-full h-3" />
              <div className="flex justify-between text-xs text-gray-500">
                <span>0</span>
                <span className={`font-medium ${progressPercentage > 50 ? 'text-orange-600' : 'text-green-600'}`}>
                  {getProgressMessage()}
                </span>
                <span>1000</span>
              </div>
            </div>
            <div className="text-xs text-gray-600 bg-white/50 p-2 rounded">
              {t('welcome.client_tip')}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer border-blue-200 hover:border-blue-300" onClick={() => onNavigate('client')}>
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-blue-600" />
            </div>
            <CardTitle className="text-2xl text-blue-900">{t('welcome.client_card_title')}</CardTitle>
            <CardDescription className="text-lg">
              {t('welcome.client_card_desc')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6">
              {t('welcome.client_card_button')}
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer border-green-200 hover:border-green-300" onClick={() => onNavigate('worker')}>
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-green-900">{t('welcome.worker_card_title')}</CardTitle>
            <CardDescription className="text-lg">
              {t('welcome.worker_card_desc')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full bg-green-600 hover:bg-green-700 text-lg py-6">
              {t('welcome.worker_card_button')}
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">
          {t('welcome.how_it_works')}
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-blue-900">{t('welcome.feature_location_title')}</h3>
            <p className="text-gray-600">
              {t('welcome.feature_location_desc')}
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-coral rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900">{t('welcome.feature_ratings_title')}</h3>
            <p className="text-gray-600">
              {t('welcome.feature_ratings_desc')}
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-green-900">{t('welcome.feature_search_title')}</h3>
            <p className="text-gray-600">
              {t('welcome.feature_search_desc')}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-16 max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">
          {t('welcome.available_specialties')}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "plumbing", "electricity", "carpentry", "drywall",
            "painting", "gardening", "cleaning", "welding"
          ].map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-shadow border border-gray-100 hover:border-blue-200"
            >
              <span className="text-sm font-medium text-gray-700">{t(`specialties.${category}`)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;
