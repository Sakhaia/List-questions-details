import "./SidebarTitle.css";

const QuestonDetailSidebarTitle = ({ title, children }) => {
  return (
    <>
      <div className="question-detail__sidebar-group">
        <span className="sidebar-meta__title">{title}</span>
        {children}
      </div>
    </>
  );
};

export default QuestonDetailSidebarTitle;
