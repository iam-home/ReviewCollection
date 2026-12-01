import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react'
import { type DataProps } from './App.tsx';

function Detail() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [posts, setPosts] = useState<DataProps[]>(() => {
    const rawData = localStorage.getItem('NotUser_localStorage');
    return rawData ? JSON.parse(rawData) : [];
  });


  useEffect(() => {
    const handleOutsideClick = () => {
      setOpenDropdownId(null);
    };

    if (openDropdownId !== null) {
      window.addEventListener('click', handleOutsideClick);
    }

    return () => {
      window.removeEventListener('click', handleOutsideClick);
    };
  }, [openDropdownId]);


  const subjectLabels: Record<string, string> = {
    movie: '영화 관람일',
    book: '완독일',
  };

  // const rawData = localStorage.getItem('NotUser_localStorage');
  // const posts: DataProps[] = rawData ? JSON.parse(rawData) : [];
  const currentPost = posts.find((item) => item.id === id);

  if (!currentPost) {
    return (
      <div className="no-cursor detail-not-found">
        <p>존재하지 않는 기록입니다.</p>
        <button className="submit-btn" onClick={() => { navigate('/', { replace: true }) }}>
          메인으로 돌아가기
        </button>
      </div>
    );
  }

  const isMenuOpen = openDropdownId === currentPost.id;

  return (
    <div className="no-cursor detail-page">
      <div className="detail-top-bar">
        <button className="cancel-btn" onClick={() => navigate(-1)}>
          ← 뒤로가기
        </button>
      </div>

      <div className="detail-container">
        <div className="detail-poster-wrapper">
          {currentPost.images ? (
            <img src={currentPost.images} alt={currentPost.title} className="detail-poster-img" />
          ) : (
            <div className="detail-no-image">No Images</div>
          )}
        </div>

        <div className="detail-content-wrapper">

          <span className="menu-btn on-detail" onClick={(e) => { e.stopPropagation(); }}>

            <div className="dropdown-container">
              <p id='filter-text' className="dropdown-btn" onClick={() => { setOpenDropdownId(isMenuOpen ? null : currentPost.id) }}>⋮</p>
              {isMenuOpen && (
                <ul className="dropdown-menu">
                  <li><a onClick={() => {
                    navigate(`/write/${currentPost.id}`)
                    setOpenDropdownId(null);


                  }}>수정</a></li>



                  <li><a onClick={() => {
                    if (!confirm(`${currentPost.title} 기록을 정말 삭제하시겠습니까?`)) return;

                    const rawData = localStorage.getItem('NotUser_localStorage');
                    if (!rawData) return;

                    const existingPosts: DataProps[] = JSON.parse(rawData);
                    const updatedPosts = existingPosts.filter((post) => post.id !== currentPost.id);

                    localStorage.setItem('NotUser_localStorage', JSON.stringify(updatedPosts));
                    setPosts(updatedPosts);

                    navigate("/");

                    setOpenDropdownId(null);

                  }} style={{ color: 'orange' }}>삭제</a></li>
                </ul>
              )}
            </div>
          </span>

          <div className="detail-header-info">
            <span className={`detail-subject-badge ${currentPost.subject === 'book' ? 'is-green' : ''}`}>
              {currentPost.subject === 'movie' ? 'MOVIE' : 'BOOK'}
            </span>
            <h1 className="detail-title">{currentPost.title}</h1>
            <p className="detail-creator">{currentPost.creator}</p>
          </div>

          <div className="detail-meta-box">
            <div className="detail-meta-item">
              <span className="meta-label">별점</span>
              <span className="meta-value">⭐ {currentPost.rating} / 5.0</span>
            </div>
            {currentPost.date && (
              <div className="detail-meta-item">
                <span className="meta-label">{subjectLabels[currentPost.subject] || '기록일'}</span>
                <span className="meta-value">{currentPost.date}</span>
              </div>
            )}
            {currentPost.releaseDate && (
              <div className="detail-meta-item">
                <span className="meta-label">개봉/출판일</span>
                <span className="meta-value">{currentPost.releaseDate}</span>
              </div>
            )}
          </div>

          <div className="detail-review-section">
            <h3 className="review-heading">감상평 및 메모</h3>
            <div className="review-box">
              <p>{currentPost.content || '작성된 감상평이 없습니다.'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Detail;
