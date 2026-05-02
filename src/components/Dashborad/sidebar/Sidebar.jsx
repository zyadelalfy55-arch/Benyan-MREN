import styles from './sidebar.module.css';
function Sidebar() {
  const links = [
    {
      icon: 'fa-solid fa-chart-column',
      title: 'status',
    },
    {
      icon: 'fa-users',
      title: 'Users managment',
    },
    {
      icon: 'fa-sharp fa-regular fa-diagram-project',
      title: 'projects managment',
    },
    {
      icon: 'fa-brands fa-dev',
      title: 'dev managment',
    },
    {
      icon: 'fa-brands fa-joomla',
      title: 'CMS',
    },
    {
      icon: 'fa-solid fa-headset',
      title: 'Live chat',
    },
  ];

  console.log(styles);
  return (
    <aside className={`${styles.sidebar} min-vh-100 py-4`}>
      <div className="fw-semibold px-3 mb-4 fs-4">Dashboard</div>

      <nav>
        {links.map((item, index) => (
          <div
            key={index}
            className={`${styles.navItem} d-flex align-items-center gap-2 px-3 py-4`}
          >
            <i className={`fa-solid ${item.icon} fs-3`}></i>
            <span className={styles.title}>{item.title}</span>
          </div>
        ))}
      </nav>
    </aside>
  );
}
export default Sidebar;
