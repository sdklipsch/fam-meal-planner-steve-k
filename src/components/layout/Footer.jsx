function Footer() {

    const thisYear = new Date().getFullYear();

    return (
        <footer>
            <div>&copy; {thisYear} Fam-Meal Planner</div>
            <div>All Rights reserved.</div>
        </footer>
    )
}

export default Footer;