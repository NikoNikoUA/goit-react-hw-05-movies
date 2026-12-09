import { Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import SharedLayout from './SharedLayout/SharedLayout';
import { Layout } from './Layout/Layout.styled';
import { ScrollTop } from './ScrollTop/ScrollTop.js'
import { Loader } from './Loader/Loader.js'

const Home = lazy(() => import('../pages/Home'));
const Movies = lazy(() => import('../pages/Movies'));
const MovieDetails = lazy(() => import('../pages/MovieDetails'));
const Review = lazy(() => import('./Review/Review'));
const Cast = lazy(() => import('./Cast/Cast'));
const NotFound = lazy(() => import('./NotFound/NotFound'));

const App = () => {
  return (
    <Layout>
      <ScrollTop />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<SharedLayout />}>
            <Route index element={<Home />} />
            <Route path="movies" element={<Movies />} />
            <Route path="movies/:movieId" element={<MovieDetails />}>
              <Route path="cast" element={<Cast />} />
              <Route path="review" element={<Review />} />
            </Route>
            <Route path="notFound" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </Layout>
  );
};

export default App;
